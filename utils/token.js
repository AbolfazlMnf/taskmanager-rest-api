const jwt = require("jsonwebtoken");

exports.generateAccessToken = (user) => {
  return jwt.sign(
    {
      user: {
        id: user._id,
        role: user.role,
      },
    },
    process.env.ACCESS_JWT_SECRET,
    { expiresIn: "20m" },
  );
};

exports.generateRefreshToken = (user) => {
  return jwt.sign(
    {
      user: {
        id: user._id,
        role: user.role,
      },
    },
    process.env.REFRESH_JWT_SECRET,
    { expiresIn: "2d" },
  );
};
