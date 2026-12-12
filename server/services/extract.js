import { getDocumentProxy } from 'unpdf';

export function layout(items) {
  const rows = new Map();
  for (const item of items.filter(i => i.str?.trim())) {
    const y = Math.round(item.transform[5] / 3);
    rows.set(y, [...(rows.get(y) ?? []), item]);
  }
  return [...rows].sort((a, b) => b[0] - a[0]).map(([, row]) => {
    let end = null;
    return row.sort((a, b) => a.transform[4] - b.transform[4]).map(item => {
      const x = item.transform[4];
      const gap = end === null ? '' : x - end > 12 ? ' | ' : x - end > 1 ? ' ' : '';
      end = x + item.width;
      return gap + item.str;
    }).join('');
  }).join('\n');
}

export async function extractPages(file) {
  const name = file.originalname;
  if (/\.(txt|md)$/i.test(name)) return { pages: [file.buffer.toString('utf8')] };
  if (!/\.pdf$/i.test(name)) return { error: 'Upload a PDF, TXT or MD file.' };
  const pdf = await getDocumentProxy(new Uint8Array(file.buffer)).catch(() => null);
  if (!pdf) return { error: 'This PDF is damaged or password protected.' };
  if (pdf.numPages > 500) return { error: 'The limit is 500 pages.' };
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) pages.push(layout((await (await pdf.getPage(i)).getTextContent()).items));
  return { pages };
}
