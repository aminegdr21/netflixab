const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // مثلا: Premium
  price: { type: Number, required: true }, // الثمن (مثلا: 9.99)
  videoQuality: { type: String }, // جودة الفيديو (4K, 1080p)
  resolution: { type: String }, // الدقة
  devices: { type: Number } // شحال من شاشة يقدر يتفرج فيها فدقة وحدة
}, { timestamps: true });

module.exports = mongoose.model('Plan', PlanSchema);