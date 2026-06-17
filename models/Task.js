const mongoose = require("mongoose");

const { taskValidationSchema } = require("./secure/taskSchema");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    minlength: 4,
    maxlength: 255,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  thumbnail: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

taskSchema.index({ title: "text" });

taskSchema.statics.taskValidation = function (body) {
  return taskValidationSchema.validate(body, { abortEarly: false });
};

module.exports = mongoose.model("Task", taskSchema);
