const Movie = require('../models/Movie');

// 1. إضافة فيلم جديد (خاصة بالأدمين)
const createMovie = async (req, res) => {
  if (req.user.isAdmin) {
    const newMovie = new Movie(req.body);
    try {
      const savedMovie = await newMovie.save();
      res.status(201).json(savedMovie);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح! خاصك تكون أدمين باش تزيد فيلم.");
  }
};

// 2. تعديل فيلم (خاصة بالأدمين)
const updateMovie = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const updatedMovie = await Movie.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true }
      );
      res.status(200).json(updatedMovie);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح ليك تعدل الأفلام!");
  }
};

// 3. مسح فيلم (خاصة بالأدمين)
const deleteMovie = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      await Movie.findByIdAndDelete(req.params.id);
      res.status(200).json("تم مسح الفيلم بنجاح.");
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح ليك تمسح الأفلام!");
  }
};

// 4. جلب فيلم واحد (أي واحد مكونيكطي يقدر يشوفو)
const getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json(err);
  }
};

// 5. جلب فيلم عشوائي للواجهة الرئيسية (Random Hero Movie)
const getRandomMovie = async (req, res) => {
  const type = req.query.type; // واش باغي فيلم ولا مسلسل
  let movie;
  try {
    if (type === "series") {
      // كنجيبو مسلسل عشوائي
      movie = await Movie.aggregate([
        { $match: { isSeries: true } },
        { $sample: { size: 1 } },
      ]);
    } else {
      // كنجيبو فيلم عشوائي
      movie = await Movie.aggregate([
        { $match: { isSeries: false } },
        { $sample: { size: 1 } },
      ]);
    }
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json(err);
  }
};

// 6. جلب ݣاع الأفلام (خاصة بالأدمين باش يشوفهم فلوحة التحكم)
const getAllMovies = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      const movies = await Movie.find();
      res.status(200).json(movies.reverse()); // reverse باش يبان الجديد هو الأول
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح!");
  }
};
// البحث عن فيلم بالسمية
const searchMovies = async (req, res) => {
  const query = req.query.q; // الكلمة لي كتب الكليان فـ البحث
  try {
    const movies = await Movie.find({
      title: { $regex: query, $options: "i" } // i كتعني ماكيهمش واش الحروف كبار ولا صغار
    });
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json(err);
  }
};
// مانساوش نزيدوها فـ module.exports لتحت
module.exports = { createMovie, updateMovie, deleteMovie, getMovie, getRandomMovie, getAllMovies , searchMovies };