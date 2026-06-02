const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
// الفوق مع الـ imports زيد هادي
const authRoute = require('./routes/auth');
const userRoute = require('./routes/users');
const movieRoute = require('./routes/movies');
const profileRoute = require('./routes/profiles');
const listRoute = require('./routes/lists');
// وتحت هاد السطر app.use(express.json()); زيد هادي
// باش نقراو المتغيرات لي كاينين فـ ملف .env
dotenv.config();

const app = express();

// Middleware باش السيرفر يقبل المعلومات بصيغة JSON ويسمح بالاتصال مع الواجهة
app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoute);
app.use('/api/users', userRoute);
app.use('/api/movies', movieRoute);
app.use('/api/profiles', profileRoute);
app.use('/api/lists', listRoute);
// ربط السيرفر بقاعدة البيانات MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('✅ تم الاتصال بقاعدة البيانات بنجاح'))
  .catch((err) => console.log('❌ كاين مشكل فـ الاتصال بقاعدة البيانات:', err));

// تجربة بسيطة باش نتأكدو بلي السيرفر خدام
app.get('/', (req, res) => {
  res.send('الباكاند ديال نيتفليكس خدام مزيان!');
});

// تحديد البورت (Port) لي غايخدم فيه السيرفر
const PORT = process.env.PORT || 5000;

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`🚀 السيرفر خدام مزيان فـ البورت ${PORT}`);
});