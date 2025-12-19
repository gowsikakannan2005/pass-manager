import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  color: { type: String, default: '#ffffff' },
  pinned: { type: Boolean, default: false },
  tags: [{ type: String }],
  isPrivate: { type: Boolean, default: false },
  password: { type: String },
  archived: { type: Boolean, default: false },
  favorite: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Note', noteSchema);
