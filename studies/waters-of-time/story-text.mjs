// Text segmentation is shared by the story timeline and streamed reply log.
const ABBR = new Set(['mr.', 'mrs.', 'ms.', 'dr.', 'prof.', 'sr.', 'jr.', 'st.', 'vs.', 'etc.', 'e.g.', 'i.e.', 'a.m.', 'p.m.']);

// Sentence ranges of a text: ends at . ! ? … (closing quotes and brackets kept
// with it), not after an abbreviation or an initial; a blank line also ends one.
export function sentenceRanges(text) {
  const ranges = [];
  let start = 0, tokenStart = 0;
  const flush = end => { if (/\S/.test(text.slice(start, end))) ranges.push({start, end}); start = end; };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (/\s/.test(ch)) tokenStart = i + 1;
    if (ch === '\n') {
      const gap = /^\n[\t \r]*\n\s*/.exec(text.slice(i));
      if (gap) { flush(i); i += gap[0].length - 1; start = i + 1; tokenStart = start; }
      continue;
    }
    if (!/[.!?…]/.test(ch)) continue;
    let end = i + 1;
    while (end < text.length && /[.!?…"'”’\])}]/.test(text[end])) end++;
    if (end < text.length && !/\s/.test(text[end])) continue;
    if (ch === '.') {
      const token = text.slice(tokenStart, i + 1).replace(/^[“"'([{]+/, '').toLowerCase();
      if (ABBR.has(token) || /^(?:[a-z]\.){2,}$/.test(token) || /^[a-z]\.$/.test(token)) continue;
    }
    flush(end); i = end - 1;
  }
  flush(text.length);
  // Leading spaces belong to no sentence: trim each range to its words.
  return ranges.map(r => { let a = r.start, b = r.end; while (a < b && /\s/.test(text[a])) a++; while (b > a && /\s/.test(text[b - 1])) b--; return {start: a, end: b}; });
}

