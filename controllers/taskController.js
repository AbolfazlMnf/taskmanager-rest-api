const Task = require("../models/Task");
const throwError = require("../utils/throwError");

const sharp = require("sharp");
const shortid = require("shortid");

const fs = require("fs");

exports.createTask = async (req, res, next) => {
  try {
    const thumbnail = req.files ? req.files.thumbnail : null;

    await Task.taskValidation({ ...req.body, thumbnail });

    if (thumbnail?.name) {
      const fileName = `${shortid.generate()}_${thumbnail.name}`;
      const uploadPath = `${process.cwd()}/public/uploads/thumbnails/${fileName}`;
      await sharp(thumbnail.data)
        .jpeg({ quality: 60 })
        .toFile(uploadPath)
        .catch((err) => {
          return res
            .status(500)
            .json({ message: "something wrong with uploading file" });
        });

      await Task.create({
        ...req.body,
        owner: req.user.id,
        thumbnail: `http://localhost:3000/uploads/thumbnails/${fileName}`,
      });
      return res
        .status(201)
        .json({ message: "task created successfully with thumbnail ! " });
    } else {
      await Task.create({ ...req.body, owner: req.user.id });
      res.status(201).json({ message: "task created successfully" });
    }
  } catch (err) {
    next(err);
  }
};

exports.editTask = async (req, res, next) => {
  const { title, description, id, completed } = req.body;
  try {
    const thumbnail = req.files ? req.files.thumbnail : null;
    await Task.taskValidation(req.body);

    const task = await Task.findOne({ _id: id });
    if (!task) {
      throwError("cant find this task", 404);
    }
    if (task.owner != req.user.id) {
      throwError("you are not the owner of this task", 400);
    }
    if (thumbnail) {
      const fileName = `${shortid.generate()}_${thumbnail.name}`;
      const uploadPath = `${process.cwd()}/public/uploads/thumbnails/${fileName}`;
      if (task.thumbnail) {
        fs.unlink(
          `${process.cwd()}/public/${task.thumbnail.split("3000")[1]}`,
          (err) => {
            if (err) {
              return res.status(500).json({ message: err.message });
            }
          },
        );
      }
      await sharp(thumbnail.data)
        .jpeg({ quality: 60 })
        .toFile(uploadPath)
        .catch((err) => {
          return res
            .status(500)
            .json({ message: "somthing went wrong for uploading file" });
        });

      task.thumbnail = `http://localhost:3000/uploads/thumbnails/${fileName}`;
    }
    task.title = title;
    task.description = description;
    task.completed = completed;
    await task.save();
    res.status(200).json({ message: "task edited successfully" });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.body;
    if (!id) {
      throwError("the id needed", 422);
    }
    const task = await Task.findOne({ _id: id, owner: req.user.id });
    if (!task) {
      throwError("cant find task with this id", 404);
    }
    if (task.owner != req.user.id) {
      throwError("you are not the owner of this task", 401);
    }
    if (task.thumbnail) {
      await fs.unlink(
        `${process.cwd()}/public${task.thumbnail.split("3000")[1]}`,
        (err) => {
          if (err) {
            throwError("somthig went wrong for deleting thumbnail !! ", 500);
          }
        },
      );
    }
    await Task.findByIdAndDelete(task._id);
    res.status(200).json({ message: "task deleted successfully" });
  } catch (err) {
    next(err);
  }
};

exports.getAllTasks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const query = req.query.query || "";
    const sort = req.query.sort == "asc" ? 1 : -1;

    let filter = { owner: req.user.id };
    if (query) {
      filter = { ...filter, title: { $regex: query, $options: "i" } };
    }

    const numberOfTasks = await Task.countDocuments(filter);
    const totalPages = Math.ceil(numberOfTasks / limit);

    const tasks = await Task.find(filter)
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: sort });
    if (!tasks.length > 0) {
      throwError("cant find any tasks", 422);
    }
    res.status(200).json({ tasks, totalPages, currentPage: page });
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const task = await Task.findOne({ _id: id, owner: req.user.id }).populate(
      "owner",
    );
    if (!task) {
      throwError("Task not found or you are not the owner.", 404);
    }
    res.status(200).json({ task });
  } catch (err) {
    next(err);
  }
};
