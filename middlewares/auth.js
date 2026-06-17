const throwError = require("../utils/throwError");

const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.get("Authorization");
  if (!authHeader) {
    return res.status(401).json({ message: "unAuthorized" });
  }
  const token = authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "token is missing" });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.ACCESS_JWT_SECRET);
    req.user = decodedToken.user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
