const User = require("../models/User");
const throwError = require("../utils/throwError");

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    if (users.length > 0) {
      res.status(200).json({ users });
    } else {
      throwError("no user found", 404);
    }
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!id) {
      throwError("the id needed", 422);
    }
    const user = await User.findOne({ _id: id });
    if (!user) {
      throwError("the user not found");
    }
    await User.findByIdAndDelete(user._id);
    res.status(200).json({ message: "the user was deleted successfully" });
  } catch (err) {
    next(err);
  }
};

exports.changeRole = async (req, res, next) => {
  try {
    const { id, role } = req.body;
    if (!id || !role) {
      throwError("the fields are required", 422);
    }

    const user = await User.findOne({ _id: id });
    if (!user) {
      throwError("user not found", 404);
    }

    if (user.role === role) {
      throwError("user already has this role", 400);
    }
    await User.updateOne({ _id: id }, { role: role });

    res.status(200).json({ message: "role changed successfully" });
  } catch (err) {
    next(err);
  }
};
