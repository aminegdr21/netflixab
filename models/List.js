const mongoose = require('mongoose');

const ListSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true }, // عنوان اللائحة (مثلا: Trending Now)
  type: { type: String }, // واش لائحة ديال الأفلام ولا المسلسلات
  genre: { type: String }, // واش أكشن، دراما، إلخ
  content: { type: Array } // هنا غايكون جدول (Array) كيهز غير الـ IDs ديال الأفلام لي كاينين فـ هاد اللائحة
}, { timestamps: true });

module.exports = mongoose.model('List', ListSchema);