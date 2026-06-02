const User = require('../models/User');
const bcrypt = require('bcryptjs');

// 1. تحديث الحساب (تغيير المودباس أو المعلومات للناس لي مكونيكطين)
const updateUser = async (req, res) => {
  if (req.user.id === req.params.id || req.user.isAdmin) {
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      req.body.password = await bcrypt.hash(req.body.password, salt);
    }
    try {
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true }
      );
      res.status(200).json(updatedUser);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("تقدر تبدل غير الحساب ديالك بوحدك!");
  }
};

// 🚀 2. دالة إكمال التسجيل (خاصة غير بالخطوة 10 لي فـ الفرانتد)
const finishSignup = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // كتاخد الكارط، النمرة، البروفايلات وكتحطهم فالداتابيز
      { new: true }
    );
    res.status(200).json(updatedUser);
  } catch (err) {
    console.error("Finish Signup Error: ", err);
    res.status(500).json(err);
  }
};

// 3. الدفع الوهمي (تفعيل الاشتراك)
const activateSubscription = async (req, res) => {
  if (req.user.id === req.params.id) {
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { 
          $set: { 
            subscriptionStatus: "Active", 
            subscriptionEndDate: new Date(new Date().setMonth(new Date().getMonth() + 1)) 
          } 
        },
        { new: true }
      );
      res.status(200).json({ message: "تم الدفع بنجاح! اشتراكك دابا مفعل.", user });
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("مايمكنش تخلص لشي حساب أخر!");
  }
};

// 4. جلب كل المستخدمين (هادي ديال الأدمين فقط)
const getAllUsers = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const users = await User.find();
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح! هادي خاصية ديال الأدمين.");
  }
};

// 5. جلب إحصائيات التسجيل
const getUserStats = async (req, res) => {
  if (req.user.isAdmin) {
    const today = new Date();
    const lastYear = today.setFullYear(today.setFullYear() - 1);
    try {
      const data = await User.aggregate([
        { $project: { month: { $month: "$createdAt" } } },
        { $group: { _id: "$month", total: { $sum: 1 } } }
      ]);
      res.status(200).json(data);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح!");
  }
};

module.exports = { updateUser, finishSignup, activateSubscription, getAllUsers, getUserStats };