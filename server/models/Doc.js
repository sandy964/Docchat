import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: mongoose.Schema.Types.ObjectId, name: String, pages: Number });
schema.index({ user: 1, name: 1 }, { unique: true }); 
export default mongoose.model('Doc', schema);
