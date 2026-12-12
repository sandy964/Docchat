import mongoose from 'mongoose';
const { ObjectId } = mongoose.Schema.Types;
const schema = new mongoose.Schema({ user: ObjectId, doc: ObjectId, name: String, page: Number, text: String });
schema.index({ user: 1, text: 'text' });
schema.index({ doc: 1 });
export default mongoose.model('Chunk', schema);
