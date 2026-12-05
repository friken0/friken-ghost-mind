// The story timeline, pure: a story is a list of BEATS on one clock, story
// time T. Everything a story shows is a function of T, so pause is rate 0,
// rewind is a smaller T and a scrub is moving T (story-transport.mjs).
//
// A beat: {id?, who, label?, to?, say? (voice-cues markup) | text, take?,
//   type? (typing seconds) | cps?, pre? (characters shown at once), hold?,
//   dur?, clip? (seconds of its acted take), marks? ([{t0, t1}] per sentence,
//   inside the clip), scene? (plain data), cues? ([{at | 'text:<off>', kind,
//   id, once?}]), snap?: 'shot', gate?, choices?, retell?, sets?, unsets?,
//   when?, log?: 'box' | 'strip' | 'screen' | 'quiet', unit?: 'line'}
// text is derived from say (cueCaption), never authored twice.
//
// Each beat splits into reading UNITS (sentences; one per line on a tape),
// the grain of every seek: step, rewind and scrub land on a unit start, and
// the voice replays from that sentence. A unit: {beat, i, text, srcStart,
// srcEnd, t0, s1 (its speech ends), t1, who, label, log}.
//
// Durations: an acted clip holds its seconds plus .7 (the room's rule); typed
// text holds its typing plus hold; text-paced holds textSeconds(text).
//
//   compileStory(spec, {path, telling, facts}) -> story
//   storyAt(story, T)  unitAt(story, T)  spokenChars(story, unit, T)
//   lineBack / lineForward / snapToUnit (story, T) -> T
//   sceneAt(story, T)  crossedCues(story, from, to, {skim})
//   withBeat(story, index, patch) -> story (same {index, local} for any T)
//   lineStory(id, lines, opts)  say(who, text, opts)
//   talkStory({id, title, name, lines})  talkAt(frame)   a station conversation (below)

import {cueCaption, compileCues} from './voice-cues.mjs';
import {sentenceRanges} from './story-text.mjs';

export const CLIP_TAIL = .7;
export const textSeconds = text => Math.max(2.8, String(text).split(/\s+/).length / 2.6 + 1);
const MODES = new Set(['dialogue', 'tape', 'film']);
const LOGS = new Set(['box', 'strip', 'screen', 'quiet']);
// Characters a second: how a pause weighs against words when a line is paced.
const CPS_EQ = 14;

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// Where a beat's sentences fall in its time: weighted by their characters,
// plus the cue script's pauses inside each one.
function weights(beat, ranges) {
  const w = ranges.map(r => Math.max(1, r.end - r.start));
  if (!beat.say) return w;
  let c = 0;
  for (const seg of compileCues(beat.say).segments) {
    if (seg.type === 'speech') { c += seg.said.length + 1; continue; }
    const at = ranges.findIndex(r => c <= r.end + 1);
    w[at < 0 ? w.length - 1 : at] += seg.ms / 1000 * CPS_EQ;
  }
  return w;
}

function beatOf(b, i, spec) {
  if (b.log != null && !LOGS.has(b.log)) throw Error('Unknown story log mode ' + b.log + ' at beat ' + i);
  const text = b.text ?? (b.say ? cueCaption(b.say) : '');
  const typed = b.type ?? (b.cps ? Math.max(0, text.length - (b.pre ?? 0)) / b.cps : 0);
  const clip = b.clip ?? null;
  const hold = b.hold ?? (typed || clip != null ? 0 : text ? textSeconds(text) : 0);
  const dur = Math.max(0, b.dur ?? (clip != null ? clip + CLIP_TAIL : typed + hold));
  return {...b, index: i, id: b.id ?? spec.id + ':' + i, who: b.who ?? 'ghost', text, type: Math.min(typed, dur), pre: b.pre ?? 0, dur, log: b.log ?? spec.log ?? 'box'};
}

function unitsOf(beat, start, mode) {
  const text = beat.text;
  if (!/\S/.test(text)) return [];
  const line = mode === 'tape' || beat.unit === 'line';
  const ranges = line ? [{start: 0, end: text.length}] : sentenceRanges(text);
  const base = {beat: beat.index, who: beat.who, label: beat.label, to: beat.to, log: beat.log};
  // Typed: each sentence starts when its first character is typed; it is spoken (on screen) once typed.
  if (beat.type > 0) {
    const n = Math.max(1, text.length - beat.pre), at = off => start + clamp((off - beat.pre) / n, 0, 1) * beat.type;
    return ranges.map((r, i) => ({...base, i, text: text.slice(r.start, r.end), srcStart: r.start, srcEnd: r.end, t0: i ? at(r.start) : start, s1: at(r.end), t1: i < ranges.length - 1 ? at(ranges[i + 1].start) : start + beat.dur}));
  }
  // An acted take with its sentence marks: exact.
  if (beat.marks?.length === ranges.length) return ranges.map((r, i) => ({...base, i, text: text.slice(r.start, r.end), srcStart: r.start, srcEnd: r.end, t0: start + (i ? beat.marks[i].t0 : 0), s1: start + beat.marks[i].t1, t1: i < ranges.length - 1 ? start + beat.marks[i + 1].t0 : start + beat.dur}));
  // Paced (a clip without marks yet, or text): by weight across the speech, the tail after.
  const w = weights(beat, ranges), total = w.reduce((a, b) => a + b, 0), speech = beat.clip != null ? beat.clip : beat.dur * .85;
  let acc = 0;
  return ranges.map((r, i) => {
    const t0 = start + speech * acc / total; acc += w[i];
    const s1 = start + speech * acc / total;
    return {...base, i, text: text.slice(r.start, r.end), srcStart: r.start, srcEnd: r.end, t0, s1, t1: i < ranges.length - 1 ? s1 : start + beat.dur};
  });
}

// spec: {id, title?, mode?, log?, beats, version?}; opts.path: the beats to
// compile (a resolved telling, story-telling.mjs), else spec.beats.
export function compileStory(spec, {path = null, telling = null, facts = null} = {}) {
  if (!spec?.id) throw Error('A story needs an id');
  const mode = spec.mode ?? 'dialogue';
  if (!MODES.has(mode)) throw Error('Unknown story mode ' + mode);
  const src = path ?? spec.beats;
  if (!Array.isArray(src) || !src.length) throw Error('Story ' + spec.id + ' has no beats');
  const beats = [], starts = [], units = [];
  let t = 0;
  src.forEach((b, i) => {
    const beat = beatOf(b, i, spec);
    beat.start = spec.mode === 'film' && b.at != null ? b.at : t;
    beats.push(beat); starts.push(beat.start);
    units.push(...unitsOf(beat, beat.start, mode));
    t = Math.max(t, beat.start + beat.dur);
  });
  const duration = spec.duration ?? t;
  const cues = [];
  for (const b of beats) for (const c of b.cues ?? []) cues.push({...c, beat: b.index, at: cueTime(b, units, c.at)});
  cues.sort((a, b) => a.at - b.at);
  return {id: spec.id, title: spec.title ?? '', version: spec.version ?? 1, mode, log: spec.log ?? 'box', skip: spec.skip ?? 'once', beats, starts, units, unitStarts: units.map(u => u.t0), duration, cues, spec, path: src, telling, facts};
}

function cueTime(b, units, at) {
  if (typeof at === 'number') return b.start + at;
  const m = /^text:(\d+)$/.exec(String(at ?? 0));
  if (!m) return b.start + (Number(at) || 0);
  const off = +m[1], u = units.find(x => x.beat === b.index && off >= x.srcStart && off <= x.srcEnd);
  if (!u) return b.start;
  return u.t0 + (u.s1 - u.t0) * clamp((off - u.srcStart) / Math.max(1, u.srcEnd - u.srcStart), 0, 1);
}

// The last index i with arr[i] <= x (-1 when none).
function lastAtOrBefore(arr, x) {
  let lo = 0, hi = arr.length;
  while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] <= x + 1e-9) lo = mid + 1; else hi = mid; }
  return lo - 1;
}

export function storyAt(story, T) {
  const t = clamp(T, 0, story.duration), index = Math.max(0, lastAtOrBefore(story.starts, t)), beat = story.beats[index];
  const local = t - beat.start, u = unitAt(story, t);
  return {T: t, index, beat, local, k: beat.dur ? clamp(local / beat.dur, 0, 1) : 1, unit: u, done: T >= story.duration - 1e-9};
}
export const unitAt = (story, T) => lastAtOrBefore(story.unitStarts, T);

// How many characters of unit i are spoken (typed, or reached by the voice) at T.
export function spokenChars(story, i, T) {
  const u = story.units[i], b = story.beats[u.beat], len = u.srcEnd - u.srcStart;
  if (T < u.t0) return 0;
  if (b.type > 0) {
    const n = Math.max(1, b.text.length - b.pre), typed = T >= b.start + b.type ? b.text.length : b.pre + Math.floor((T - b.start) / b.type * n);
    return clamp(typed - u.srcStart, 0, len);
  }
  return clamp(Math.round((T - u.t0) / Math.max(1e-6, u.s1 - u.t0) * len), 0, len);
}

// Is beat i still typing at T (a press finishes the typing before it moves on)?
const typing = (story, T) => { const at = storyAt(story, T), b = at.beat; return b.type > 0 && at.local < b.type - 1e-9 ? b.start + b.type : null; };

// Back one line: to this unit's start, or (within 1.2 s of it) the one before.
export const BACK_GRACE = 1.2;
export function lineBack(story, T) {
  const i = unitAt(story, T);
  if (i < 0) return 0;
  const u = story.units[i];
  if (T - u.t0 > BACK_GRACE) return u.t0;
  return i > 0 ? story.units[i - 1].t0 : 0;
}
// Forward one line: finish the typing first, then the next unit (the end after the last).
export function lineForward(story, T) {
  const done = typing(story, T);
  if (done != null) return done;
  const i = unitAt(story, T);
  return i + 1 < story.units.length ? story.units[i + 1].t0 : story.duration;
}
// The sentence boundary for T: the start of the unit it is in (a gap between
// units, a blank or a pause beat, snaps to its own beat start).
export function snapToUnit(story, T) {
  const i = unitAt(story, T), at = storyAt(story, T);
  if (i < 0) return at.beat.start;
  const u = story.units[i];
  return T <= u.t1 + 1e-9 || at.beat.index === u.beat ? u.t0 : at.beat.start;
}

// The scene the story asks for at T: its beat's plain data (null if none),
// how far into the beat, and the beat before (to ease from). Hosts must
// derive every picture from this, never from state only forward play builds.
export function sceneAt(story, T) {
  const at = storyAt(story, T), prev = at.index > 0 ? story.beats[at.index - 1] : null;
  return {T: at.T, index: at.index, beat: at.beat, local: at.local, k: at.k, scene: at.beat.scene ?? null, prev: prev?.scene ?? null, done: at.done};
}

// The cues crossed going from -> to. Only forward play crosses cues (a rewind
// or a scrub fires nothing); a skim (shuttle, hurry) fires only the latest
// state-setting ('persist') cue of each id, so the world is right when it lands.
export function crossedCues(story, from, to, {skim = false} = {}) {
  if (!(to > from)) return [];
  const out = story.cues.filter(c => c.at > from + 1e-9 && c.at <= to + 1e-9);
  if (!skim) return out;
  const last = new Map();
  for (const c of out) if (c.kind === 'persist') last.set(c.id, c);
  return [...last.values()];
}

// The same story with one beat changed (a measured clip, its marks, a new
// text): T maps through {index, local}, so the reader never jumps.
export function withBeat(story, index, patch) {
  const path = story.path.map((b, i) => i === index ? {...b, ...patch} : b);
  return compileStory(story.spec, {path, telling: story.telling, facts: story.facts});
}
export function mapTime(from, to, T) {
  const at = storyAt(from, T), b = to.beats[at.index];
  return b ? clamp(b.start + Math.min(at.local, b.dur), 0, to.duration) : to.duration;
}

// Ghost/Else line arrays (ghost-lines.mjs, prime-memory.mjs) as a story:
// {who|label|role, say|text, file?, seconds?, to?, ...scene fields}.
// base: where the clips are (story-voice.mjs); beat(line): extra beat fields
// (cues, gate, hold, retell, log) a host adds per line.
const SPEAKER = /^ELSE/i;
export const lineWho = l => SPEAKER.test(l.who ?? l.label ?? '') || l.role === 'else' ? 'else' : l.who && !/^(ghost|friken\.ghost)$/i.test(l.who) ? String(l.who).toLowerCase() : 'ghost';
export function lineStory(id, lines, {title = '', log = 'box', scene = null, base = null, beat = null, skip = 'once'} = {}) {
  return compileStory({id, title, log, skip, mode: 'dialogue', beats: lines.map(l => {
    const {who, label, role, say, text, file, seconds, to, ...rest} = l;
    return {who: lineWho(l), label, to, say, text, take: file ? {kind: 'clip', file, ...(base ? {base} : {})} : null, dur: seconds, scene: scene ? scene(l) : rest, ...(beat ? beat(l) : {})};
  })});
}
// One line, one beat: a quip, a found thing, a caption that used to vanish.
export function say(who, text, {id = null, title = '', label, cues, log = 'box', take = null} = {}) {
  return compileStory({id: id ?? 'say:' + who + ':' + text.length + ':' + text.slice(0, 24), title, log, beats: [{who, label, text, cues, take}]});
}

// A station conversation (HQ board.mjs): your captain and a resident (or a venue's staff) talking, each line typed in
// one after the other like Ghost's and Else's, in the one deck under the two-shot (station-walk.mjs), with its
// transport (J/K/L), its rolling log and the full log (H). The host runs it open (story-player.mjs): it rests at its
// end while a reply is wanted (the deck's choices), and each reply appends the captain's line and the answer.
//   lines: [{who: 'captain' | 'resident' | 'system', text}]
// TALK_CPS: characters a second a line types at; TALK_LEAD: the beat before the first line (the camera's push-in);
// TALK_REST: the rest after a line, by who said it.
export const TALK_CPS = 30, TALK_LEAD = .8, TALK_REST = Object.freeze({captain: .45, resident: .75, system: .6});
export function talkStory({id, title = '', name = '', lines}) {
  const tag = String(name).trim().split(/\s+/)[0].toUpperCase().slice(0, 6);
  return compileStory({id, title, mode: 'dialogue', log: 'box', beats: [
    {who: 'system', text: '', dur: TALK_LEAD},
    ...lines.map(l => ({who: l.who, label: l.who === 'resident' ? tag : undefined, text: l.text, cps: TALK_CPS, hold: TALK_REST[l.who] ?? .6})),
  ]});
}
// How open a mouth is on the letters being typed: vowels open it, the lips close on m/b/p, a space or a stop rests it.
// Averaged over the last three letters, so it moves by syllable, not by keystroke.
const OPEN = ch => /[aeiouy]/i.test(ch) ? 1 : /[mbp]/i.test(ch) ? .05 : /[fvw]/i.test(ch) ? .25 : /[a-z0-9]/i.test(ch) ? .5 : .1;
export function mouthAt(text, n) {
  let s = 0, k = 0;
  for (let i = Math.max(0, n - 3); i < n; i++) { s += OPEN(text[i]); k++; }
  return k ? s / k : 0;
}
// The line under a stage frame's T ({story, T, mode, ended}): who says it, whether it is typing now (playing, or
// skimmed and rewound: the mouth runs with the tape; paused it rests), and how open the mouth is.
// -> {who, speaking, mouth} | null (before the first line). HQ hands it to the figures (station-figures.mjs talk, mouth).
const MOVING = new Set(['play', 'hurry', 'shuttle']);
export function talkAt(fr) {
  const st = fr?.story; if (!st) return null;
  const i = unitAt(st, fr.T); if (i < 0) return null;
  const u = st.units[i], b = st.beats[u.beat], n = spokenChars(st, i, fr.T), len = u.srcEnd - u.srcStart;
  const typing = b.type > 0 && fr.T < b.start + b.type - 1e-6 && n < len;
  const speaking = typing && MOVING.has(fr.mode) && !fr.ended;
  return {who: u.who, speaking, mouth: speaking ? mouthAt(u.text, n) : 0};
}
