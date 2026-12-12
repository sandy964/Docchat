import { Doc } from '../models/index.js';
import { saveDoc, removeDoc } from '../services/documents.js';
import { extractPages } from '../services/extract.js';
import { chunk } from '../services/chunker.js';

export async function list(req, res) {
  const docs = await Doc.find({ user: req.user }).sort('name');
  res.json(docs.map(d => ({ id: d.id, name: d.name, pages: d.pages })));
}
export async function upload(req, res) {
  if (!req.file) return res.status(400).json({ error: 'Choose a file.' });
  const { pages, error } = await extractPages(req.file);
  if (error) return res.status(400).json({ error });
  const blank = pages.flatMap((text, i) => (text.trim() ? [] : [i + 1]));
  if (blank.length === pages.length) return res.status(400).json({ error: 'No readable text found. Scanned files are not supported yet.' });
  const result = await saveDoc(req.user, req.file.originalname, pages.map(p => chunk(p)));
  res.json({ ...result, blank });
}
export async function destroy(req, res) {
  res.status((await removeDoc(req.user, req.params.id)) ? 200 : 404).json({});
}
