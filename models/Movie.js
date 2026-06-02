const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true }, // عنوان الفيلم
  desc: { type: String }, // قصة الفيلم
  img: { type: String }, // الصورة الرئيسية
  imgTitle: { type: String }, // صورة العنوان لي كتبان وسط الفيلم
  imgSm: { type: String }, // صورة مصغرة
  trailer: { type: String }, // الرابط ديال التريلر (Youtube)
  video: { type: String }, // الرابط ديال الفيلم الأصلي
  year: { type: String }, // سنة الإصدار
  limit: { type: Number }, // العمر المسموح (+12, +18)
  genre: { type: String }, // النوع (أكشن، كوميديا...)
  isSeries: { type: Boolean, default: false } // واش فيلم ولا مسلسل
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);