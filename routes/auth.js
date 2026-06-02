const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// مسار التسجيل: POST /api/auth/register
router.post('/register', register);

// مسار تسجيل الدخول: POST /api/auth/login
router.post('/login', login);
// تحقق من الإيميل
router.post('/check-email', require('../controllers/authController').checkEmail);
module.exports = router;