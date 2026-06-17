const avatarSchema = require("../models/secure/avatarSchema");
const User = require("../models/User");
const throwError = require("../utils/throwError");

const sharp = require("sharp");
const shortid = require("shortid");
const fs = require("fs/promises");
const path = require("path");

exports.addAvatar = async (req, res, next) => {
  try {
    const avatar = req.files.avatar;
    if (!avatar) {
      throwError("the avatar required", 400);
    }
    await avatarSchema.validate(avatar, { abortEarly: false });
    const user = await User.findOne({ _id: req.user.id });
    if (!user) {
      throwError("please login first", 401);
    }
    const fileName = `${shortid.generate()}_${avatar.name}`;
    const uploadPath = `${process.cwd()}/public/uploads/avatars/${fileName}`;
    try {
      await sharp(avatar.data)
        .resize(256, 256, {
          fit: "cover",
          position: "center",
        })
        .jpeg({ quality: 60 })
        .toFile(uploadPath);
    } catch (err) {
      console.error("Sharp error:", err);
      throwError("Something went wrong while processing the file", 500);
    }
    const avatarUrl = `http://localhost:3000/uploads/avatars/${fileName}`;

    await User.updateOne({ _id: req.user.id }, { avatar: avatarUrl });

    res.status(201).json({
      message: "avatar added successfully",
      avatar: avatarUrl,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteAvatar = async (req, res, next) => {
  try {
    const user = await User.findOne({ _id: req.user.id });
    const avatar = user.avatar;
    if (!avatar) {
      throwError("there is no avatar for deleting");
    }
    const url = new URL(user.avatar);
    const filePath = path.join(process.cwd(), "public", url.pathname);

    try {
      await fs.unlink(filePath);
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }

    await User.updateOne({ _id: user.id }, { avatar: "" });
    res.status(200).json({ message: "the avatar deleted successfully" });
  } catch (err) {
    next(err);
  }
};
