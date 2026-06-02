const List = require('../models/List');

// 1. إضافة لائحة جديدة (خاصة بالأدمين)
const createList = async (req, res) => {
  if (req.user.isAdmin) {
    const newList = new List(req.body);
    try {
      const savedList = await newList.save();
      res.status(201).json(savedList);
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح! خاصك تكون أدمين باش تزيد لائحة.");
  }
};

// 2. مسح لائحة (خاصة بالأدمين)
const deleteList = async (req, res) => {
  if (req.user.isAdmin) {
    try {
      await List.findByIdAndDelete(req.params.id);
      res.status(200).json("تم مسح اللائحة بنجاح.");
    } catch (err) {
      res.status(500).json(err);
    }
  } else {
    res.status(403).json("غير مسموح ليك تمسح اللوائح!");
  }
};

// 3. جلب اللوائح باش نبينوهم فـ الواجهة (لأي مستخدم مكونيكطي)
const getLists = async (req, res) => {
  const typeQuery = req.query.type; // واش باغي لوائح ديال الأفلام ولا المسلسلات
  const genreQuery = req.query.genre; // واش باغي أكشن، كوميديا...
  let list = [];

  try {
    if (typeQuery) {
      if (genreQuery) {
        // جيب لوائح محددة بالنوع (مثلا: مسلسلات كوميدية)
        list = await List.aggregate([
          { $sample: { size: 10 } }, // كنجيبو 10 عشوائيا باش كل مرة تبان حاجة جديدة
          { $match: { type: typeQuery, genre: genreQuery } },
        ]);
      } else {
        // جيب لوائح محددة غير بالصنف (أفلام أو مسلسلات)
        list = await List.aggregate([
          { $sample: { size: 10 } },
          { $match: { type: typeQuery } },
        ]);
      }
    } else {
      // جيب 10 لوائح عشوائية (ديال الصفحة الرئيسية)
      list = await List.aggregate([{ $sample: { size: 10 } }]);
    }
    res.status(200).json(list);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = { createList, deleteList, getLists };