import mongoose from 'mongoose';
import User from './User.js';
import Doc from './Doc.js';
import Chunk from './Chunk.js';
export { User, Doc, Chunk };
export async function connect(uri) {
  await mongoose.connect(uri);
  await Promise.all([User.init(), Doc.init(), Chunk.init()]); 
}
