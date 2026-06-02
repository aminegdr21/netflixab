const express = require('express');
const router = express.Router();
const verify = require('../middleware/verifyToken');
const { 
  createMovie, 
  updateMovie, 
  deleteMovie, 
  getMovie, 
  getRandomMovie, 
  getAllMovies 
} = require('../controllers/movieController');

// هاد الروتس كاملين كيحتاجو الواحد يكون مكونيكطي (verify)

router.post('/', verify, createMovie); // إضافة
router.put('/:id', verify, updateMovie); // تعديل
router.delete('/:id', verify, deleteMovie); // مسح
router.get('/find/:id', verify, getMovie); // جلب فيلم واحد
router.get('/random', verify, getRandomMovie); // جلب فيلم عشوائي
router.get('/', verify, getAllMovies); // جلب كل الأفلام

module.exports = router;