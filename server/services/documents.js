import mongoose from 'mongoose';
import { Doc, Chunk } from '../models/index.js';

async function dropDoc(user, docId, session) {
  const { deletedCount } = await Doc.deleteOne({ _id: docId, user }, { session });
  if (deletedCount) await Chunk.deleteMany({ doc: docId, user }, { session });
  return deletedCount > 0;
}
export async function removeDoc(user, docId) {
  if (!mongoose.isValidObjectId(docId)) return false;
  return mongoose.connection.transaction(session => dropDoc(user, docId, session));
}

export async function saveDoc(user, name, pages) {
  let replaced = false;
  await mongoose.connection.transaction(async session => {
    const old = await Doc.findOne({ user, name }).session(session);
    replaced = !!old;
    if (old) await dropDoc(user, old._id, session);
    const [doc] = await Doc.create([{ user, name, pages: pages.length }], { session });
    const rows = pages.flatMap((parts, i) => parts.map(text => ({ user, doc: doc._id, name, page: i + 1, text })));
    await Chunk.insertMany(rows, { session });
  });
  return { replaced };
}
export async function searchChunks(user, query, limit = 6) {
  const terms = query.match(/[\p{L}\p{N}]+/gu)?.join(' ');
  if (!terms) return [];
  const rows = await Chunk.find({ user, $text: { $search: terms } }, { score: { $meta: 'textScore' } })
    .sort({ score: { $meta: 'textScore' } }).limit(limit).lean();
  return rows.map(r => ({ text: r.text, page: r.page, name: r.name, doc: String(r.doc) }));
}
