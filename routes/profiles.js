const express = require('express');
const router = express.Router();
const verify = require('../middleware/verifyToken');
const { addProfile, updateProfile, deleteProfile } = require('../controllers/profileController');

// هادشي كامل كيحتاج المستخدم يكون مكونيكطي
router.post('/', verify, addProfile); // زيد بروفايل
router.put('/:profileId', verify, updateProfile); // بدل بروفايل
router.delete('/:profileId', verify, deleteProfile); // مسح بروفايل

module.exports = router;