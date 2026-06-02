const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false, 
  },
  profiles: [
    {
      name: String,
      profilePic: String,
      myList: Array
    }
  ],
  cardNumber: { type: String, default: "" },
  expirationDate: { type: String, default: "" },
  cvv: { type: String, default: "" },
  phoneNumber: { type: String, default: "" },
  phone: { type: String, default: "" },
  
  // 🚀 هادي ديجا عندك ونادية جداً غاتقبل "Trial" و "Active" و "Inactive"
  subscriptionStatus: { type: String, default: "Inactive" }, 
  subscriptionPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' }, 
  subscriptionEndDate: { type: Date },

  // 🚀 التعديل هو هاد السطر: زدنها هنا باش MongoDB تقبلها وتخزنها ملي تجي من Signup!
  trialEndDate: { type: Date } 

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);