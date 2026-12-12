export function chunk(text, size = 1500) {
  const lines = text.split('\n').flatMap(l => l.match(new RegExp(`.{1,${size}}`, 'g')) ?? []);
  const header = lines.slice(0, 3).join('\n').slice(0, 300);
  const out = [];
  let current = '';
  for (const line of lines) {
    if (current && current.length + line.length > size) { out.push(current); current = header; }
    current += (current ? '\n' : '') + line;
  }
  if (current) out.push(current);
  return out;
}
