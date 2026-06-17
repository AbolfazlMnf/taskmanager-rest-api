const User = require("../models/User");

module.exports = (requiredRole) => {
  return (req, res, next) => {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "you need to sign up first" });
    }
    const userRole = user.role;

    if (userRole !== requiredRole) {
      return res
        .status(403)
        .json({ message: "you don't have the role needed" });
    }
    next();
  };
};
