const express = require('express');
const router = express.Router();
const verify = require('../middleware/verifyToken');
const { createList, deleteList, getLists } = require('../controllers/listController');

router.post('/', verify, createList); // إضافة (أدمين)
router.delete('/:id', verify, deleteList); // مسح (أدمين)
router.get('/', verify, getLists); // جلب اللوائح للواجهة

module.exports = router;