const jwt = require('jsonwebtoken');

const verify = (req, res, next) => {
  const authHeader = req.headers.token;
  if (authHeader) {
    const token = authHeader.split(" ")[1]; // كنجبدو الساروت من الهيدر

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
      if (err) return res.status(403).json("الساروت (Token) مابقاش خدام ولا غالط!");
      req.user = user; // كنلصقو معلومات اليوزر فـ الطلب
      next(); // كنقولو ليه دوز كمل الخدمة ديالك
    });
  } else {
    return res.status(401).json("راك مامكونيكطيش!");
  }
};

module.exports = verify;