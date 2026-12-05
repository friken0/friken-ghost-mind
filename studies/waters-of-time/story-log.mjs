// The story log, pure: what the reader sees of a story at story time T.
//
// Nothing vanishes when a sentence ends. The collapsed box is a ROLLING view:
// the last few reading units (sentences) scroll up, the current one bright
// (spoken part white, the rest dim: karaoke), earlier ones dimmer, each with a
// speaker tag. The unit being READ keeps its row for its reading grace even
// when later units are short. Wrapping is computed from a unit's whole text,
// never from the spoken part, so glyphs never rewrap as playback advances.
//
// The EXPANDED log is the whole segment up to the furthest point heard
// (fullLog), with the lines ahead counted, never shown (no spoilers).
// The JOURNAL is the visit's codex: every story told, newest first.
//
//   sentenceRanges(text)              -> [{start, end}] UTF-16 offsets, abbreviation-aware
//   wrapRange(text, range, cols)      -> [{start, end, text, offsets}] (offsets: the end offset of each glyph)
//   rollingView(story, T, {rows, cols}) -> [{unit, who, tag, text, spoken, state}]
//   fullLog(story, {T, high})         -> {entries: [{unit, who, tag, text, t0, state}], ahead}
//   createJournal({storage, key, cap}) -> {add(record), list(), clear()}
//
// The splitter and wrapper came from the old per-surface subtitle pages
// module; this is their home now.

import {unitAt, spokenChars} from './story-timeline.mjs';

import {sentenceRanges as splitSentences} from './story-text.mjs';

export const sentenceRanges = splitSentences;
const safeGlyph = ch => /[\x00-\x1f\x7f]/.test(ch) ? ' ' : ch;

// Word-wrap one range of a text to cols glyphs a line (a word longer than a
// line is cut). Each glyph keeps its source end offset, so a spoken count maps
// onto the lines exactly; astral characters count as one glyph.
export function wrapRange(text, range, cols) {
  const lines = [];
  let cells = [];
  const flush = () => { if (cells.length) { lines.push({start: cells[0].start, end: cells.at(-1).end, text: cells.map(c => c.glyph).join(''), offsets: cells.map(c => c.end)}); cells = []; } };
  for (const token of text.slice(range.start, range.end).matchAll(/\S+/gu)) {
    const start = range.start + token.index;
    let offset = start;
    const word = Array.from(token[0], g => { const c = {glyph: safeGlyph(g), start: offset, end: offset + g.length}; offset = c.end; return c; });
    if (cells.length && cells.length + 1 + word.length > cols) flush();
    if (cells.length) cells.push({glyph: ' ', start: cells.at(-1).end, end: start});
    for (const c of word) { if (cells.length === cols) flush(); cells.push(c); }
  }
  flush();
  return lines;
}

// The speaker tag column: a fixed width in the box, the speaker's own ink.
export const TAG_W = 7;
export const WHO = Object.freeze({
  ghost: {tag: 'GHOST', ink: '#55ffff'},
  else: {tag: 'ELSE', ink: '#ff7ad9'},
  friken: {tag: 'FRIKEN', ink: '#ffd26a'},
  pc: {tag: 'PC', ink: '#7dffb0'},
  stardiver: {tag: 'DIVER', ink: '#d8ccff'},
  // A station conversation (HQ board.mjs): your captain, and whoever he is talking to (tagged by their name).
  captain: {tag: 'YOU', ink: '#8ae8ff'},
  resident: {tag: '', ink: '#ffd26a'},
  system: {tag: '', ink: '#bfefff'},
  title: {tag: '', ink: '#ffd26a'},
});
export const whoOf = who => WHO[who] ?? {tag: String(who ?? '').toUpperCase().slice(0, TAG_W - 1), ink: '#bfefff'};
const tagOf = unit => unit.label ?? whoOf(unit.who).tag;

// How long the reader needs a unit on screen, at least: 2.5 s, or its words
// at 3.3 a second plus 1.5 s.
export const readGrace = text => Math.max(2.5, String(text).trim().split(/\s+/).filter(Boolean).length / 3.3 + 1.5);

const wraps = new WeakMap();
function linesOf(unit, cols) {
  let m = wraps.get(unit);
  if (!m) wraps.set(unit, m = new Map());
  if (!m.has(cols)) m.set(cols, wrapRange(unit.text, {start: 0, end: unit.text.length}, Math.max(4, cols)));
  return m.get(cols);
}

// The rolling box: rows lines of the units logged to the box ('box') that
// have started by T. The window ends with the current unit (its whole
// sentence shows at once); it never starts below the first line of a unit
// still being read. If both cannot fit, the read one keeps its lines and the
// current unit shows the line its voice is on.
// logs: the log modes this view shows ('box'; a strip story's one row also shows 'screen' lines).
export function rollingView(story, T, {rows = 3, cols = 60, logs = ['box']} = {}) {
  const text = cols - TAG_W, cur = unitAt(story, T);
  if (cur < 0) return [];
  const box = [];
  for (let i = cur; i >= 0 && box.length < rows + 2; i--) if (logs.includes(story.units[i].log)) box.unshift(i);
  if (!box.length) return [];
  const C = box.at(-1), out = [];
  for (const i of box) {
    const u = story.units[i], ls = linesOf(u, text), spoken = i === C ? spokenChars(story, i, T) : u.text.length;
    ls.forEach((l, j) => out.push({unit: i, who: u.who, tagged: tagOf(u), text: l.text, spoken: l.offsets.filter(o => o <= spoken).length, line: j, last: j === ls.length - 1}));
  }
  // The first unit still being read (its speech, or its reading grace, not over).
  const R = box.find(i => i !== C && Math.max(story.units[i].s1, story.units[i].t0 + readGrace(story.units[i].text)) > T) ?? C;
  const firstR = out.findIndex(l => l.unit === R), firstC = out.findIndex(l => l.unit === C);
  // The window ends with the current sentence, as much of it as fits, and always its spoken line.
  const spokenLine = out.findIndex(l => l.unit === C && l.spoken < Array.from(l.text).length);
  const end = Math.min(out.length - 1, Math.max(spokenLine < 0 ? out.length - 1 : spokenLine, firstC + rows - 1));
  out.length = end + 1;
  let start = Math.max(0, out.length - rows);
  if (start > firstR) {
    start = firstR;
    const want = spokenLine < 0 ? out.findLastIndex(l => l.unit === C) : spokenLine;
    if (want >= start + rows) { const keep = out.slice(start, start + rows - 1); return mark([...keep, out[want]], C, R); }
  }
  return mark(out.slice(start, start + rows), C, R);
}
// States, and the speaker tag only where the speaker changes (and on the top row).
function mark(lines, C, R) {
  return lines.map((l, i) => ({...l, tag: i === 0 || lines[i - 1].who !== l.who || lines[i - 1].tagged !== l.tagged ? l.tagged : '', state: l.unit === C ? 'current' : l.unit >= R || l.unit === C - 1 ? 'past' : 'older'}));
}

// The whole segment as far as it has been heard: every unit (any log mode but
// none hidden) up to high, the current one marked; then how many lie ahead.
export function fullLog(story, {T = 0, high = 0} = {}) {
  const edge = Math.max(T, high), cur = unitAt(story, T), entries = [];
  let ahead = 0;
  story.units.forEach((u, i) => {
    if (u.t0 > edge + 1e-9) { ahead++; return; }
    entries.push({unit: i, who: u.who, tag: tagOf(u), text: u.text, t0: u.t0, beat: u.beat, state: i === cur ? 'current' : i < cur ? 'heard' : 'ahead-heard'});
  });
  return {entries, ahead};
}

// The visit's journal (the codex of every story told): in memory, mirrored to
// storage for a returning visit. A convenience only: it works with storage
// blocked or empty, and keeps at most cap entries (oldest go first).
export function createJournal({storage = null, key = 'friktal-story-journal-v1', cap = 400} = {}) {
  let list = [];
  try { const raw = storage?.getItem(key); if (raw) list = JSON.parse(raw).filter(e => e && typeof e.text === 'string').slice(-cap); } catch { list = []; }
  const save = () => { try { storage?.setItem(key, JSON.stringify(list)); } catch { /* storage blocked: this visit only */ } };
  return {
    // record: {story, title, telling, unit, who, tag, text, at}
    add(record) { list.push({...record, at: record.at ?? Date.now()}); if (list.length > cap) list = list.slice(-cap); save(); },
    has: (story, unit, telling = null) => list.some(e => e.story === story && e.unit === unit && (e.telling ?? null) === telling),
    list: () => list.slice().reverse(),
    clear() { list = []; save(); },
    get size() { return list.length; },
  };
}

// Replies are streamed by the audio host. These views take heard source offsets,
// including across speaker changes, and use the same wrapping as scripted stories.
const clampIndex=(text,index)=>{
 let at=Math.max(0,Math.min(text.length,Number.isFinite(index)?Math.floor(index):0));
 if(at>0&&/[\uDC00-\uDFFF]/.test(text[at]||''))at--;
 return at;
};

export function compileSubtitleCues(text,{columns=76,rows=3,phraseBreaks=true}={}){
 if(typeof text!=='string'||text.length>32000)throw Error('Subtitle source must be a string of at most32000 characters');
 if(!Number.isInteger(columns)||columns<16||columns>76||!Number.isInteger(rows)||rows<1||rows>3)throw Error('Subtitle grid must fit16..76 columns and1..3 rows');
 const cues=[];
 for(const range of phraseBreaks?sentenceRanges(text):[{start:0,end:text.length}]){
  const lines=wrapRange(text,range,columns);
  for(let i=0;i<lines.length;i+=rows){const page=lines.slice(i,i+rows);cues.push({start:page[0].start,end:page.at(-1).end,lines:page});}
 }
 return {text,columns,rows,cues};
}

export function subtitleFrame(compiled,index,{speaker='GHOST',field='ghost',state='speaking'}={}){
 const at=clampIndex(compiled.text,index),cues=compiled.cues;
 let lo=0,hi=cues.length;
 // An index is the number of heard source characters. At the first character
 // of the next phrase (not yet heard), keep the preceding phrase in place.
 while(lo<hi){const mid=(lo+hi)>>1;if(cues[mid].start<at)lo=mid+1;else hi=mid;}
 const cueIndex=cues.length?Math.max(0,lo-1):-1,cue=cues[cueIndex]||null;
 const lines=(cue?.lines||[]).map(line=>{let spoken=0;while(spoken<line.offsets.length&&line.offsets[spoken]<=at)spoken++;return {...line,spoken};});
 return {speaker,field,state,index:at,cueIndex,cue,lines,complete:state==='complete'};
}

/** Waiting/failure preserves the last heard page. Only actual speaking can
 * admit a new source/role. Complete belongs to the currently admitted source. */
export function createHeardPageLog(options){
 let compiled=null,source=null,snapshot=null;
 return {
  update({text,field='ghost',speaker='GHOST',index=0,state='speaking'}={}){
   if(!['speaking','complete','waiting'].includes(state))throw Error('Unknown subtitle playback state');
   if(state==='waiting')return snapshot;
   if(typeof text!=='string')throw Error('Exact subtitle source required');
   const same=source?.text===text&&source.field===field&&source.speaker===speaker;
   if(state==='complete'&&!same)return snapshot;
   const at=clampIndex(text,index),restart=state==='speaking'&&same&&at===0&&(snapshot?.index||0)>0;
   if(!same||restart){compiled=compileSubtitleCues(text,options);source={text,field,speaker};snapshot=null;}
   const nextIndex=Math.max(snapshot?.index||0,at);
   if(snapshot?.index===nextIndex&&snapshot.state===state)return snapshot;
   snapshot=subtitleFrame(compiled,nextIndex,{speaker,field,state});return snapshot;
  },
  clear(){compiled=source=snapshot=null;},
  get frame(){return snapshot;},
  get compiled(){return compiled;}
 };
}

/** One immutable current line, with its completed predecessor above it. */
export function createHeardLineLog({columns=76}={}){
 const base=createHeardPageLog({columns,rows:1,phraseBreaks:false});
 return {update(input){const frame=base.update(input);if(!frame)return null;const previous=base.compiled.cues[frame.cueIndex-1]?.lines[0];return {...frame,lines:[previous?{...previous,spoken:Array.from(previous.text).length}:null,frame.lines[0]||null]};},clear(){base.clear();},get frame(){return base.frame;}};
}
