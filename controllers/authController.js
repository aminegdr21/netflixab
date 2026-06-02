const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// دالة التسجيل (الخطوة 1 فـ الفرانتد)
const register = async (req, res) => {
  try {
    // 1. كنتأكدو واش الإيميل كاين ديجا باش مانعاودوش نكرييوه
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json("هاد الإيميل مسجل ديجا!");
    }

    // 2. تشفير المودباس
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    // 3. كانكرييو الحساب غير بالإيميل والمودباس (داكشي لاخر غايدار ليه Update من بعد)
    const newUser = new User({
      email: req.body.email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();
    // كنصيفطو النتيجة باش الفرانتد ياخد savedUser._id
    res.status(201).json(savedUser); 
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// دالة تسجيل الدخول (Login)
// دالة تسجيل الدخول (Login)
const login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).json("الإيميل أو كلمة المرور غالطة!");

    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) return res.status(401).json("الإيميل أو كلمة المرور غالطة!");

    // 🚀 هنا فين كان المشكل! زدنا "mySecretKey123" كخطة بديلة يلا مالقاش ملف .env
    const secretKey = process.env.JWT_SECRET_KEY || "mySecretKey123";
    
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      secretKey,
      { expiresIn: "5d" }
    );

    const { password, ...info } = user._doc;
    res.status(200).json({ ...info, token });
  } catch (err) {
    console.error("Login Error:", err); // باش يبان ليك الإيرور فـ التيرمينال
    res.status(500).json(err);
  }
};
// دالة التحقق واش الإيميل كاين فـ قاعدة البيانات
const checkEmail = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(200).json({ exists: true });
    } else {
      return res.status(200).json({ exists: false });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};
module.exports = { register, login ,checkEmail };