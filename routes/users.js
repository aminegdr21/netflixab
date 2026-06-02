const express = require('express');
const router = express.Router();
const verify = require('../middleware/verifyToken');
const { updateUser, finishSignup, activateSubscription, getAllUsers, getUserStats } = require('../controllers/userController');

// تحديث الحساب (خاصو يكون مكونيكطي - verify)
router.put('/:id', verify, updateUser);

// 🚀 إكمال التسجيل (بدون حماية verify حيت يلاه كيتسجل)
router.put('/finish-signup/:id', finishSignup);

// الدفع الوهمي لتفعيل الحساب
router.post('/pay/:id', verify, activateSubscription);

// الأدمين كيجيب ݣاع المستخدمين
router.get('/', verify, getAllUsers);

// إحصائيات الأدمين
router.get('/stats', verify, getUserStats);

module.exports = router;