import mongoose from 'mongoose';

const ClickSchema = new mongoose.Schema({
  code: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now, index: true },
  ip: { type: String },
  referrer: { type: String },
  ua: { type: String },
  country: { type: String, default: null }
}, { versionKey: false });

export default mongoose.model('Click', ClickSchema);
