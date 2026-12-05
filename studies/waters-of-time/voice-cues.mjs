// Voice acting cues: the small markup a spoken line is written in, and the
// cast that performs it. Kokoro-82M (the only TTS engine here) takes plain
// text, one voice and one speed per call: no SSML, no style tags, no pitch,
// no pauses beyond its own punctuation. Everything else is stitched:
// compileCues() turns a line into phrases and timed silences, and the
// renderer (render-call-voice.mjs) synthesizes each phrase with its own
// voice/speed/phonemes, then pitches, stretches, levels and joins them.
// See Voice-Acting.md for the full syntax and the engine's real limits.
//
//   [huh?!~~] <pause 400> {spooked} A ghostly cursor... I must be *dream'n*.
//
//   <400> or <pause 400>   silence, ms (scaled by the profile's pause)
//   <beat>                 a short beat (220 ms)
//   ...  (mid-line)        trailing phrase + an ellipsis pause (380 ms)
//   [huh?!]                a non-verbal / interjection as its own utterance;
//                          a NONVERBALS name uses its phonemes, any other
//                          text is said as written: [Oh.] [Whoa!]
//   word~  [huh~~~]        drawn out: each ~ stretches that phrase 30%
//   *word*                 emphasis: its own phrase, a touch slower, up a
//                          semitone, +3 dB
//   [word](/ˈIPA/)         say this word with these phonemes
//   {sleepy} {rate=.8 pitch=-2 gain=-3 whisper}
//                          delivery from here on (until the next {...});
//                          {} returns to the speaker's defaults
//
// Plain text is valid markup. A line's caption is cueCaption(say): the
// words, the interjections as written, none of the stage directions.

// Who speaks how. voice: Kokoro voice id; rate: Kokoro speed; pitch:
// semitones (formant-preserving shift after synthesis); pause: scales every
// timed pause. A line's `who` (or role/label) picks its profile.
export const VOICE_PROFILES = Object.freeze({
  ghost: Object.freeze({voice: 'am_michael', rate: .94, pitch: 0, pause: 1}),
  else: Object.freeze({voice: 'af_heart', rate: .98, pitch: 0, pause: .9}),
  friken: Object.freeze({voice: 'am_puck', rate: .96, pitch: .7, pause: 1.15}), // Friken.Prime at fifteen: young, half asleep
  captain: Object.freeze({voice: 'bm_george', rate: .95, pitch: 0, pause: 1}),
  alien: Object.freeze({voice: 'bm_lewis', rate: .86, pitch: -4, pause: 1.25}),
});
export function profileFor(line) {
  const who = String(line.who ?? line.role ?? line.label ?? 'ghost').toLowerCase();
  const key = /^else/.test(who) ? 'else' : /^friken\.prime|^friken$/.test(who) ? 'friken' : VOICE_PROFILES[who] ? who : 'ghost';
  const base = VOICE_PROFILES[key];
  return {...base, name: key, voice: line.voice ?? base.voice, rate: line.speed ?? base.rate};
}

// Moods: deltas on the speaker's delivery. rate multiplies, pitch adds
// semitones, gain adds dB, pause multiplies the pauses that follow.
export const MOODS = Object.freeze({
  sleepy: {rate: .86, pitch: -.6, gain: -2, pause: 1.3},
  excited: {rate: 1.08, pitch: 1.2, gain: 1.5, pause: .8},
  spooked: {rate: .9, pitch: .8, gain: -1, pause: 1.2},
  deadpan: {rate: .96, pitch: -.5, gain: -1, pause: 1.1},
  warm: {rate: .93, pitch: -.3, gain: 0, pause: 1.1},
  smug: {rate: .95, pitch: -.4, gain: .5, pause: 1.15},
  aside: {rate: 1.04, pitch: -.5, gain: -4, pause: .9},
  urgent: {rate: 1.1, pitch: .6, gain: 1.5, pause: .7},
  whisper: {rate: .9, pitch: 0, gain: -6, pause: 1.2, whisper: true},
});

// Interjections Kokoro mangles from spelling (it reads "Huh?!" as "Hi",
// "Hmm." as "Hummed"): each gets phonemes, a delivery and a caption.
export const NONVERBALS = Object.freeze({
  huh: {ipa: 'hˈʌ', caption: 'Huh'},
  hm: {ipa: 'hˈʌm', caption: 'Hm', rate: .9},
  hmm: {ipa: 'hˈʌmː', caption: 'Hmm', rate: .85},
  mm: {ipa: 'ˈʌmː', caption: 'Mm', rate: .85, gain: -2},
  uh: {ipa: 'ˈʌː', caption: 'Uh'},
  oh: {ipa: 'ˈoʊ', caption: 'Oh'},
  ah: {ipa: 'ˈɑː', caption: 'Ah'},
  heh: {ipa: 'hˈɛh', caption: 'Heh', gain: -2},
  ha: {ipa: 'hˈɑː', caption: 'Ha'},
  laugh: {ipa: 'hˈɑː hɑː hɑː', caption: '*laughs*', rate: 1.05},
  sigh: {ipa: 'hˈɑːː', caption: '*sigh*', rate: .78, gain: -6, whisper: true},
  gasp: {ipa: 'hˈæʔ', caption: '*gasp*', rate: 1.1, gain: -1},
  yawn: {ipa: 'ˈɑːːm', caption: '*yawn*', rate: .72, gain: -3},
  ugh: {ipa: 'ˈʌɡ', caption: 'Ugh'},
  whoa: {ipa: 'wˈoʊ', caption: 'Whoa'},
});

// Names espeak gets wrong ("Friken" comes out "Fry-ken"). Whole words,
// case-insensitive; possessive 's keeps the override.
export const LEXICON = Object.freeze({
  friken: 'fɹˈɪkən',
  friktal: 'fɹˈɪktəl',
  stardiver: 'stˈɑːɹdˌaɪvɚ',
  ghostlink: 'ɡˈoʊstlˌɪŋk',
  moknon: 'mˈɑːknɑːn',
});

export const PAUSE = Object.freeze({beat: 220, ellipsis: 380, join: 40, emphasis: 30, lead: 150, tail: 300});

const DIRECTIVE_KEYS = new Set(['rate', 'pitch', 'gain', 'pause', 'stretch']);
function directive(body, at) {
  const out = {};
  for (const item of body.trim().split(/\s+/).filter(Boolean)) {
    const kv = /^([a-z]+)=(-?\d*\.?\d+)$/.exec(item);
    if (kv) { if (!DIRECTIVE_KEYS.has(kv[1])) throw Error('Unknown cue setting ' + kv[1] + ' at ' + at); out[kv[1]] = Number(kv[2]); continue; }
    if (item === 'whisper') { Object.assign(out, MOODS.whisper); continue; }
    if (!MOODS[item]) throw Error('Unknown mood {' + item + '} at ' + at);
    Object.assign(out, MOODS[item]);
  }
  return out;
}

// Split plain text into word/IPA parts: [word](/ipa/) and LEXICON names.
// An IPA part keeps the written word it stands for (captions, read-along).
function partsOf(text) {
  const parts = [], push = (value, ipa) => { const last = parts.at(-1); if (ipa === undefined && last?.text !== undefined) last.text += value; else parts.push(ipa === undefined ? {text: value} : {ipa, word: value}); };
  text = text.replace(/(?<=[a-z])\.(?=[A-Z])/g, ' '); // Friken.Ghost is said as two words
  const re = /\[([^\]]+)\]\(\/([^/]+)\/\)|([A-Za-z]+)('s)?/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    push(text.slice(last, m.index)); last = m.index + m[0].length;
    if (m[1]) { push(m[1], m[2]); continue; }
    const key = m[3].toLowerCase();
    if (LEXICON[key]) push(m[0], LEXICON[key] + (m[4] ? 'z' : ''));
    else push(m[0]);
  }
  push(text.slice(last));
  return parts.filter(p => p.ipa || p.text);
}
// Kokoro speaks at most ~510 phoneme tokens per call. A phrase longer than
// MAX_PHRASE characters splits at its last sentence (else clause, else word)
// boundary inside the limit; the pieces join at PAUSE.join, like sentences.
export const MAX_PHRASE = 200;
function bounded(text) {
  const out = [];
  while (text.length > MAX_PHRASE) {
    const head = text.slice(0, MAX_PHRASE), cut = [/.*[.!?…]["”’)]?(?=\s)/s, /.*[,;:—](?=\s)/s, /.*(?=\s)/s].map(re => re.exec(head)?.[0].length).find(n => n > 20) ?? MAX_PHRASE;
    out.push(text.slice(0, cut).trim()); text = text.slice(cut).trim();
  }
  return [...out, text];
}
// An interjection standing as its own sentence in plain text ("Huh?! A
// cursor.") is performed as one: [huh?!]. Kokoro reads a spelled "Huh?!"
// as "Hi". Inside a sentence ("Oh good") it stays a word.
const INTERJECTION = new RegExp('(?<=^|[.!?…]["”’)]?\\s+)(' + ['huh', 'hmm', 'hm', 'mm', 'uh', 'oh', 'ah', 'heh', 'ugh', 'whoa'].join('|') + ')([.!?]+)(?=\\s|$)', 'gi');

// say -> {caption, segments}. segments: {type: 'pause', ms} or
// {type: 'speech', parts: [{text} | {ipa, word}], said, rate, pitch, gain, stretch, whisper}.
// rate: the delivered speaking rate; pitch semitones; gain dB; said: the
// phrase's words as captioned. voice-master's phraseSpeed/realizePhrase turn
// rate, stretch and pitch into a Kokoro speed and PCM; every path uses them.
export function compileCues(say, profile = VOICE_PROFILES.ghost) {
  if (typeof say !== 'string' || !say.trim()) throw Error('A spoken line needs words');
  const caption = cueCaption(say);
  say = say.replace(INTERJECTION, '[$1$2]');
  const segments = [];
  let mood = {};
  const deliver = (extra = {}) => {
    const rate = profile.rate * (mood.rate ?? 1) * (extra.rate ?? 1);
    return {rate: +rate.toFixed(3), pitch: +((profile.pitch ?? 0) + (mood.pitch ?? 0) + (extra.pitch ?? 0)).toFixed(2), gain: +((mood.gain ?? 0) + (extra.gain ?? 0)).toFixed(2), stretch: +((mood.stretch ?? 1) * (extra.stretch ?? 1)).toFixed(3), whisper: !!(mood.whisper || extra.whisper)};
  };
  const pauseScale = () => (profile.pause ?? 1) * (mood.pause ?? 1);
  const pause = ms => {
    const last = segments.at(-1);
    if (!last) return; // a line never opens on silence; the renderer owns the lead-in
    if (last.type === 'pause') last.ms = Math.max(last.ms, ms); else segments.push({type: 'pause', ms: Math.round(ms)});
  };
  const saidOf = parts => parts.map(p => p.text ?? p.word).join('').replace(/\s+/g, ' ').trim();
  const speech = (parts, extra) => {
    if (!parts.some(p => p.ipa || /[A-Za-z0-9]/.test(p.text))) return;
    if (segments.at(-1)?.type === 'speech') segments.push({type: 'pause', ms: extra?.join ?? PAUSE.join});
    const {join, ...rest} = extra ?? {};
    segments.push({type: 'speech', parts, said: saidOf(parts), ...deliver(rest)});
  };
  const words = (str, extra) => { for (const piece of bounded(str.trim())) speech(partsOf(piece), extra); };
  // Plain text between cues: ellipses, *emphasis* and word~ split it.
  const text = chunk => {
    const re = /\*([^*]+)\*|((?:\[[^\]]+\]\(\/[^/]+\/\)|[^\s~*])+)(~+)|(\.\.\.|…)(?=\s+\S)/g;
    let last = 0;
    for (const m of chunk.matchAll(re)) {
      const before = chunk.slice(last, m.index); last = m.index + m[0].length;
      if (m[4]) { words(before + m[4]); pause(PAUSE.ellipsis * pauseScale()); continue; }
      words(before);
      if (m[1]) speech(partsOf(m[1].trim()), {rate: .9, pitch: 1, gain: 3, join: PAUSE.emphasis});
      else speech(partsOf(m[2]), {stretch: 1 + .3 * m[3].length, join: PAUSE.emphasis});
    }
    // Punctuation the split left behind ("dream'n*." -> ".") belongs to the phrase before it.
    const rest = chunk.slice(last);
    if (!/[A-Za-z0-9]/.test(rest)) { const prev = segments.at(-1); if (prev?.type === 'speech' && rest.trim()) { prev.parts.push({text: rest.trim()}); prev.said = saidOf(prev.parts); } }
    else words(rest);
  };
  const re = /<\s*(?:pause\s+)?(\d+)\s*>|<\s*beat\s*>|\{([^}]*)\}|\[([^\]]+)\](?!\(\/)/g;
  let last = 0;
  for (const m of say.matchAll(re)) {
    const before = say.slice(last, m.index); last = m.index + m[0].length;
    text(before);
    if (m[1] !== undefined) pause(Number(m[1]) * pauseScale());
    else if (m[0].includes('beat')) pause(PAUSE.beat * pauseScale());
    else if (m[2] !== undefined) mood = directive(m[2], m.index);
    else {
      const nv = /^([A-Za-z' ]+?)([?!.,]*)(~*)$/.exec(m[3].trim());
      if (!nv) throw Error('Unreadable interjection [' + m[3] + ']');
      const [, word, punct, tilde] = nv, known = NONVERBALS[word.toLowerCase()];
      const stretch = 1 + .3 * tilde.length;
      if (known) speech([{ipa: known.ipa + (punct || '.'), word: known.caption + (known.caption.startsWith('*') ? '' : punct)}], {rate: known.rate ?? 1, gain: known.gain ?? 0, whisper: known.whisper, stretch});
      else speech(partsOf(word + (punct || '.')), {stretch});
    }
  }
  text(say.slice(last));
  if (segments.at(-1)?.type === 'pause') segments.pop();
  if (!segments.length) throw Error('Nothing to say in ' + JSON.stringify(say));
  return {caption, segments};
}

// The words a listener reads: no pauses, moods or phoneme spellings.
export function cueCaption(say) {
  return say
    .replace(/<\s*(?:pause\s+)?\d+\s*>|<\s*beat\s*>|\{[^}]*\}/g, ' ')
    .replace(/\[([^\]]+)\]\(\/[^/]+\/\)/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/~+/g, '')
    .replace(/\[([^\]]+)\]/g, (_, inner) => {
      const nv = /^([A-Za-z' ]+?)([?!.,]*)$/.exec(inner.trim()), known = nv && NONVERBALS[nv[1].toLowerCase()];
      return ' ' + (known ? known.caption + (known.caption.startsWith('*') ? '' : nv[2]) : inner.trim()) + ' ';
    })
    .replace(/\s+([,.!?;:])/g, '$1').replace(/\s+/g, ' ').trim();
}

// A spoken line: who says it, its clip, its cue script and its caption.
// Authors write `say`; `text` (what every caption and pacing reader uses)
// is derived from it, so the two never drift.
export const cued = line => ({...line, text: cueCaption(line.say)});
export const spoken = (who, file, say, extra = {}) => cued({who, file, say, ...extra});
