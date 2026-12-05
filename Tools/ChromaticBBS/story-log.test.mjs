import test from 'node:test';
import assert from 'node:assert/strict';

import {sentenceRanges, wrapRange, rollingView, fullLog, createJournal, readGrace, TAG_W} from './story-log.mjs';
import {compileStory, spokenChars} from './story-timeline.mjs';

const texts = (text, rs) => rs.map(r => text.slice(r.start, r.end));

test('sentences: abbreviations, initials, quotes and ellipses keep one sentence whole', () => {
  const t = 'Dr. Who met Mr. A. B. Smith at 5 p.m. today. "Is that so?" he asked… Then e.g. nothing happened.\n\nA new paragraph';
  assert.deepEqual(texts(t, sentenceRanges(t)), ['Dr. Who met Mr. A. B. Smith at 5 p.m. today.', '"Is that so?"', 'he asked…', 'Then e.g. nothing happened.', 'A new paragraph']);
  assert.deepEqual(texts('v1.2 is out. Yes!', sentenceRanges('v1.2 is out. Yes!')), ['v1.2 is out.', 'Yes!']);
  assert.deepEqual(sentenceRanges('   '), []);
});

test('wrapping keeps UTF-16 offsets: an emoji is one glyph, offsets map spoken counts exactly', () => {
  const t = 'Go 🚀 now, friend, before it is too late for us all.', lines = wrapRange(t, {start: 0, end: t.length}, 12);
  assert.ok(lines.every(l => Array.from(l.text).length <= 12));
  assert.equal(lines[0].text, 'Go 🚀 now,');
  assert.equal(lines.at(-1).end, t.length);
  for (const l of lines) assert.equal(l.offsets.length, Array.from(l.text).length);
  const long = wrapRange('Supercalifragilistic', {start: 0, end: 20}, 8);
  assert.deepEqual(long.map(l => l.text), ['Supercal', 'ifragili', 'stic']);
});

const story = compileStory({id: 'roll', beats: [
  {who: 'ghost', text: 'One. Two words. Three is a longer sentence that runs on for quite a while across the box.', dur: 12},
  {who: 'else', text: 'Short.', dur: 2},
  {who: 'ghost', text: 'Tiny.', dur: 1},
  {who: 'ghost', text: 'Fine.', dur: 1},
]});

test('the rolling view keeps the last lines, speaker tags, karaoke on the current line', () => {
  const T = story.beats[1].start + .5, rows = rollingView(story, T, {rows: 3, cols: 50});
  assert.equal(rows.length, 3);
  const cur = rows.filter(r => r.state === 'current');
  assert.equal(cur.length, 1); assert.equal(cur[0].text, 'Short.'); assert.equal(cur[0].tag, 'ELSE');
  assert.equal(cur[0].spoken, spokenChars(story, story.units.findIndex(u => u.text === 'Short.'), T));
  assert.ok(rows.some(r => r.state !== 'current' && r.unit < cur[0].unit), 'earlier lines stay, dimmer');
  assert.equal(rollingView(story, 0, {rows: 3, cols: 50})[0].tag, 'GHOST');
});

test('the line being read is never dropped while its reading grace runs, however short the lines after it', () => {
  const long = story.units.findIndex(u => u.text.startsWith('Three')), u = story.units[long];
  const grace = Math.max(u.s1, u.t0 + readGrace(u.text));
  for (let T = u.t0; T < Math.min(grace, story.duration); T += .1) {
    const rows = rollingView(story, T, {rows: 2, cols: 30});
    assert.ok(rows.some(r => r.unit === long && r.line === 0), 'at ' + T.toFixed(1) + ' the sentence being read keeps its first line');
    assert.ok(rows.some(r => r.state === 'current'), 'and the current line shows');
    assert.ok(rows.length <= 2);
  }
});

test('one row shows the line the voice is on (a phone, a strip): never a later wrap of the same sentence', () => {
  const i = story.units.findIndex(u => u.text.startsWith('Three')), u = story.units[i];
  const first = rollingView(story, u.t0 + .01, {rows: 1, cols: 30});
  assert.equal(first.length, 1); assert.equal(first[0].unit, i); assert.equal(first[0].line, 0);
  const late = rollingView(story, u.s1 - .05, {rows: 1, cols: 30});
  assert.ok(late[0].line > 0, 'it follows the voice down the sentence');
});

test('glyphs never rewrap as the voice advances (stable wrap)', () => {
  const i = story.units.findIndex(u => u.text.startsWith('Three')), u = story.units[i];
  const shape = new Map();
  for (let T = u.t0; T < u.t1; T += .25) for (const r of rollingView(story, T, {rows: 3, cols: 40}).filter(r => r.unit === i)) {
    if (shape.has(r.line)) assert.equal(r.text, shape.get(r.line), 'line ' + r.line + ' at ' + T.toFixed(2));
    else shape.set(r.line, r.text);
  }
  assert.ok(shape.size >= 2, 'a wrapped sentence was checked');
});

test('the full log goes as far as heard, counts what lies ahead and never shows it', () => {
  const T = story.beats[1].start + .1, L = fullLog(story, {T, high: T});
  assert.equal(L.entries.at(-1).text, 'Short.');
  assert.equal(L.entries.at(-1).state, 'current');
  assert.equal(L.ahead, 2);
  assert.ok(!L.entries.some(e => e.text === 'Tiny.'), 'no spoilers');
  assert.equal(fullLog(story, {T: 0, high: story.duration}).ahead, 0, 'rewound: everything heard stays in the log');
});

test('the journal is a convenience: it survives blocked storage and keeps its cap', () => {
  const blocked = {getItem() { throw Error('no'); }, setItem() { throw Error('no'); }};
  const j = createJournal({storage: blocked, cap: 3});
  for (let i = 0; i < 5; i++) j.add({story: 's', unit: i, who: 'ghost', text: 'line ' + i});
  assert.equal(j.size, 3); assert.equal(j.list()[0].text, 'line 4');
  const mem = new Map(), store = {getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v)};
  createJournal({storage: store}).add({story: 's', unit: 0, text: 'kept'});
  assert.equal(createJournal({storage: store}).list()[0].text, 'kept');
  assert.equal(TAG_W, 7);
});

import {compileSubtitleCues,subtitleFrame,createHeardPageLog,createHeardLineLog} from './story-log.mjs';

test('fixed phrase cues preserve decimal targets, abbreviations and source punctuation',()=>{
 const text='Dr. Else sets the target to19.54. “Who gets to choose?”\n\nFriken.Ghost replies: you do, mofker!';
 const compiled=compileSubtitleCues(text),cues=compiled.cues;
 assert.equal(cues.length,3);
 assert.equal(cues[0].lines[0].text,'Dr. Else sets the target to19.54.');
 assert.equal(cues[1].lines[0].text,'“Who gets to choose?”');
 assert.equal(cues[2].lines[0].text,'Friken.Ghost replies: you do, mofker!');
 for(const cue of cues){assert.equal(text[cue.start],cue.lines[0].text[0]);assert.equal(text.slice(cue.start,cue.end).replace(/\s+/g,' '),cue.lines.map(l=>l.text).join(' '));}
});

test('every visible glyph keeps its original UTF16 offset without repeats or missing long words',()=>{
 const text='   First\tword '+('longword'.repeat(42))+' 🙂 final\n\nSecond phrase.';
 const compiled=compileSubtitleCues(text,{columns:32,rows:3});
 assert.ok(compiled.cues.length>4);
 const visible=compiled.cues.flatMap(c=>c.lines).map(l=>l.text).join('').replace(/\s/g,'');
 assert.equal(visible,text.replace(/\s/g,''));
 let last=0;
 for(const cue of compiled.cues){assert.ok(cue.start>=last);last=cue.end;assert.ok(cue.lines.length<=3);for(const line of cue.lines){const glyphs=Array.from(line.text);assert.ok(glyphs.length<=32);assert.equal(glyphs.length,line.offsets.length);for(let i=0;i<glyphs.length;i++){assert.ok(line.offsets[i]>=line.start&&line.offsets[i]<=line.end);if(glyphs[i]!==' ')assert.equal(text.slice(line.offsets[i]-glyphs[i].length,line.offsets[i]),glyphs[i]);}}}
 const emoji=text.indexOf('🙂');assert.equal(subtitleFrame(compiled,emoji+1).index,emoji,'never highlight half of a surrogate pair');
});

test('a phrase is held through its punctuation and whitespace until the next phrase is actually heard',()=>{
 const text='First sentence.  Second sentence!';
 const c=compileSubtitleCues(text),next=c.cues[1].start;
 assert.equal(subtitleFrame(c,0).cueIndex,0);
 assert.equal(subtitleFrame(c,c.cues[0].end).cueIndex,0);
 assert.equal(subtitleFrame(c,next).cueIndex,0);
 assert.equal(subtitleFrame(c,next+1).cueIndex,1);
 assert.equal(subtitleFrame(c,text.length).lines[0].spoken,'Second sentence!'.length);
});

test('long-sentence pages never rewrap or move a glyph as playback advances through them',()=>{
 const text=Array.from({length:85},(_,i)=>'word'+i).join(' ')+'.';
 const compiled=compileSubtitleCues(text,{columns:28,rows:3});assert.ok(compiled.cues.length>=5);
 const positions=new Map();let previous=-1;
 for(let n=0;n<=text.length;n++){
  const f=subtitleFrame(compiled,n);assert.ok(f.cueIndex>=previous);previous=f.cueIndex;
  const key=f.cueIndex,layout=f.lines.map(l=>({text:l.text,start:l.start,end:l.end}));
  if(positions.has(key))assert.deepEqual(layout,positions.get(key));else positions.set(key,layout);
  for(const line of f.lines)assert.equal(line.spoken,line.offsets.filter(end=>end<=n).length);
 }
 assert.equal(positions.size,compiled.cues.length);
});

test('waiting/failure cannot replace the heard page or advance an unheard source/role',()=>{
 const track=createHeardPageLog(),text='Keep this sentence. Do not erase it while I load.';
 assert.equal(track.update({text,index:0,state:'waiting'}),null);
 const first=track.update({text,index:0,state:'speaking'}),compiled=track.compiled;
 assert.equal(first.lines[0].spoken,0);
 const heard=track.update({text,index:19,state:'speaking'});
 assert.equal(track.compiled,compiled,'source is compiled once, not per progress update');
 assert.equal(track.update({text:'Unheard replacement.',speaker:'ELSE',field:'companion',index:19,state:'waiting'}),heard);
 assert.equal(track.update({text:'Unheard replacement.',speaker:'ELSE',field:'companion',index:20,state:'complete'}),heard);
 assert.equal(track.update({text,index:2,state:'speaking'}).index,heard.index,'late progress cannot rewind');
 const final=track.update({text,index:text.length,state:'complete'});
 assert.equal(track.update({text,index:0,state:'waiting'}),final,'queue preparation keeps completed cue');
 const elseFrame=track.update({text:'My turn now.',speaker:'ELSE',field:'companion',index:0,state:'speaking'});
 assert.equal(elseFrame.speaker,'ELSE');assert.equal(elseFrame.lines[0].spoken,0);
 assert.equal(track.update({text,index:text.length,state:'complete'}),elseFrame,'late old-speaker finish cannot steal the display');
});

test('an actual replay resets the same source, duplicate progress is stable and clear revokes old completion',()=>{
 const track=createHeardPageLog(),text='Again, with feeling.';
 track.update({text,state:'speaking',index:0});const final=track.update({text,state:'complete',index:text.length});
 assert.equal(track.update({text,state:'complete',index:text.length}),final);
 const replay=track.update({text,state:'speaking',index:0});assert.equal(replay.index,0);assert.equal(replay.lines[0].spoken,0);
 track.clear();assert.equal(track.frame,null);assert.equal(track.update({text,state:'complete',index:text.length}),null);
});

test('admission and maximum-length work are bounded without timers or automatic progress',()=>{
 assert.throws(()=>compileSubtitleCues('a'.repeat(32001)),/32000/);
 assert.throws(()=>compileSubtitleCues('bounded',{columns:77}),/grid/);
 assert.throws(()=>compileSubtitleCues('bounded',{rows:4}),/grid/);
 assert.throws(()=>createHeardPageLog().update({text:'x',state:'invented'}),/Unknown/);
 const source=('Word '.repeat(6399)+'end.').slice(0,32000),compiled=compileSubtitleCues(source);
 assert.ok(compiled.cues.length<200);assert.ok(compiled.cues.every(c=>c.lines.length<=3&&c.lines.every(l=>l.offsets.length<=76)));
 assert.equal(subtitleFrame(compiled,0).index,0);
});

test('rolling captions keep the heard predecessor above one anchored current line and hold during waits',async()=>{
 const t=createHeardLineLog({columns:24}),text='The first line stays here. The second line arrives. Then the third.';
 const first=t.update({text,index:1});assert.equal(first.lines[0],null);assert.ok(first.lines[1].text.startsWith('The first'));
 const next=t.update({text,index:32});assert.equal(next.lines[0].text,first.lines[1].text);assert.equal(next.lines[0].spoken,first.lines[1].text.length);assert.notEqual(next.lines[1].text,first.lines[1].text);
 const wait=t.update({text:'unheard',index:100,state:'waiting'});assert.deepEqual(wait.lines,next.lines);assert.equal(wait.index,next.index);
});
