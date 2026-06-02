const User = require('../models/User');

// 1. إضافة بروفايل جديد (سمية + أفاتار)
const addProfile = async (req, res) => {
  try {
    // كنقلبو على المستخدم بالـ ID ديالو وكنزيدو البروفايل الجديد فـ الخانة ديال profiles
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $push: { profiles: req.body } }, // req.body غايكون فيه name و profilePic
      { new: true }
    );
    res.status(200).json(user.profiles);
  } catch (err) {
    res.status(500).json(err);
  }
};

// 2. تعديل بروفايل (يلا بغا يبدل السمية ولا الأفاتار)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { _id: req.user.id, "profiles._id": req.params.profileId }, // كنقلبو على اليوزر والبروفايل بالضبط
      {
        $set: {
          "profiles.$.name": req.body.name,
          "profiles.$.profilePic": req.body.profilePic,
        }
      },
      { new: true }
    );
    res.status(200).json(user.profiles);
  } catch (err) {
    res.status(500).json(err);
  }
};

// 3. مسح بروفايل
const deleteProfile = async (req, res) => {
  try {
    // كنحيدو البروفايل من الـ Array ديال profiles
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { profiles: { _id: req.params.profileId } } },
      { new: true }
    );
    res.status(200).json(user.profiles);
  } catch (err) {
    res.status(500).json(err);
  }
};
// إضافة أو إزالة فيلم من قائمتي (My List)
const toggleMyList = async (req, res) => {
  try {
    const { movieId, action } = req.body; // action: 'add' ولا 'remove'
    
    let updateQuery;
    if (action === 'add') {
      // $addToSet كنزيدو الفيلم بلا مايتعاود جوج مرات
      updateQuery = { $addToSet: { "profiles.$.myList": movieId } }; 
    } else {
      // $pull كنحيدو الفيلم
      updateQuery = { $pull: { "profiles.$.myList": movieId } };
    }

    const user = await User.findOneAndUpdate(
      { _id: req.user.id, "profiles._id": req.params.profileId },
      updateQuery,
      { new: true }
    );
    res.status(200).json(user.profiles);
  } catch (err) {
    res.status(500).json(err);
  }
};
module.exports = { addProfile, updateProfile, deleteProfile , toggleMyList};