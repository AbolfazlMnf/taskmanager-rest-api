const User = require("../models/User");
const throwError = require("../utils/throwError");
const { sendEmail } = require("../utils/mailer");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.createUser = async (req, res, next) => {
  try {
    await User.userValidation(req.body);
    const { email, password, name } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      throwError("this user is currently existed", 422);
    } else {
      const newUser = new User({ email, password, name, role: "user" });
      // await User.create({ name, password, email });
      await newUser.save();
      res.status(201).json({ message: "user created successfully" });
    }
  } catch (err) {
    next(err);
  }
};

exports.handleLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      throwError("no user is existed with this email", 404);
    }
    const isEqual = await bcrypt.compare(password, user.password);
    if (isEqual) {
      const accessToken = await generateAccessToken(user);
      const refreshToken = await generateRefreshToken(user);
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "Lax",
        maxAge: 2 * 24 * 60 * 60 * 1000,
        domain:
          process.env.NODE_ENV === "production"
            ? ".yourdomain.com"
            : "localhost",
        path: "/",
      });
      res.status(200).json({
        message: "you signed in successfully",
        accessToken,
        userId: user._id.toString(),
        role: user.role,
      });
    } else {
      throwError("email or password is wrong", 422);
    }
  } catch (err) {
    next(err);
  }
};

exports.handleForgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      throwError("no user existed with this email", 404);
    }
    const token = jwt.sign(
      {
        user: {
          userId: user._id.toString(),
        },
      },
      process.env.ACCESS_JWT_SECRET,
      { expiresIn: "15m" },
    );
    const resetlink = `http://localhost:3000/auth/reset-pass/${token}`;

    //send email
    // sendEmail(
    //   email,
    //   user.name,
    //   "reset ur link",
    //   `here is ur resetlink <a href:${resetlink}>click to open</a> `,
    // );
    res
      .status(200)
      .json({ message: "the reset link was sent to ur email", resetlink });
  } catch (err) {
    next(err);
  }
};

exports.handleResetPass = async (req, res, next) => {
  try {
    const token = req.params.token;
    const { password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
      throwError("the passwords aren't match", 422);
    }
    const decodedToken = jwt.verify(token, process.env.ACCESS_JWT_SECRET);
    if (!decodedToken) {
      throwError("you must login first", 401);
    }
    const user = await User.findOne({ _id: decodedToken.user.userId });
    if (!user) {
      throwError("no user found with this id", 404);
    }
    user.password = password;
    await user.save();
    res.status(200).json({ message: "the password is changed successfully" });
  } catch (err) {
    next(err);
  }
};
