import mongoose from 'mongoose';

const ShortUrlSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  url: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: true },
  expireAt: { type: Date, default: null, index: true },
  createdBy: { type: String, default: null }
}, { versionKey: false });

// Optional TTL index if expireAt is set (Mongo will remove doc after expireAt)
ShortUrlSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0, sparse: true });

export default mongoose.model('ShortUrl', ShortUrlSchema);
