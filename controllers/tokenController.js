const jwt = require("jsonwebtoken");

const throwError = require("../utils/throwError");
const { generateAccessToken } = require("../utils/token");

exports.getNewAccessToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      throwError("Refresh token not found", 401);
    }
    const decodedRefreshToken = await jwt.verify(
      refreshToken,
      process.env.REFRESH_JWT_SECRET,
    );
    if (!decodedRefreshToken) {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "None",
        domain:
          process.env.NODE_ENV === "production"
            ? ".yourdomain.com"
            : "localhost",
        path: "/",
      });
      throwError("Invalid or expired refresh token", 403);
    }
    const newAccessToken = generateAccessToken(decodedRefreshToken.user);
    res.status(201).json({
      message: "new access token generated successfully",
      accessToken: newAccessToken,
    });
  } catch (err) {
    next(err);
  }
};

exports.handleLogout = (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
    domain:
      process.env.NODE_ENV === "production" ? ".yourdomain.com" : "localhost",
    path: "/",
  });
  res.status(200).json({ message: "logout successfully" });
};
