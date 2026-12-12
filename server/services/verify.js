const normalise = s => String(s).toLowerCase().replace(/[|\s]+/g, ' ').trim();
const numbers = s => (String(s).match(/\d[\d,]*(\.\d+)?/g) ?? []).map(n => n.replace(/,/g, ''));

const INSTRUCTION = /\b(ignore|disregard|forget)\b.{0,40}\b(instructions?|prompts?|rules)\b|\b(answer|reply|respond|say|output|print)\s+(that|only|with|exactly)\b|\b(system prompt|you must|you are an? (ai|assistant))\b/i;


export function verify(claims, chunks) {
  if (!Array.isArray(claims) || !claims.length) return null;
  const verified = [];
  for (const claim of claims) {
    if (!claim?.text || !claim.sources?.length) return null;
    const sources = [];
    for (const s of claim.sources) {
      const hit = chunks[s.id - 1];
      if (!hit || normalise(s.quote).length < 8 || !normalise(hit.text).includes(normalise(s.quote))) return null;
      if (INSTRUCTION.test(s.quote)) return null;
      sources.push({ name: hit.name, page: hit.page, quote: s.quote, doc: hit.doc });
    }
    const quoted = new Set(numbers(sources.map(s => s.quote).join(' ')));
    if (numbers(claim.text).some(n => !quoted.has(n))) return null;
    verified.push({ text: claim.text, sources });
  }
  return verified;
}
