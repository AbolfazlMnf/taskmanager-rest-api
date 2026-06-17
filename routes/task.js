const taskController = require("../controllers/taskController");
const authMiddleware = require("../middlewares/auth");

const { Router } = require("express");

const router = new Router();

// get all tasks by filter and sort and pagination
// GET  /task
router.get("/task", authMiddleware, taskController.getAllTasks);

// get task by id
// GET  /task/:id
router.get("/task/:id", authMiddleware, taskController.getTaskById);

// create new task
// POST /task
router.post("/task", authMiddleware, taskController.createTask);

// edit task
// PUT  /task
router.put("/task", authMiddleware, taskController.editTask);

// delete task
//DELETE /task
router.delete("/task", authMiddleware, taskController.deleteTask);

module.exports = router;
