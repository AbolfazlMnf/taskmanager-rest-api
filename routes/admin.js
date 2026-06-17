const { Router } = require("express");

const adminController = require("../controllers/adminController");
const roleMiddleware = require("../middlewares/role");
const authMiddleware = require("../middlewares/auth");

const router = new Router();

// get all users
// GET /admin/users
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.getAllUsers,
);

// change user role
// POST /admin/users/role
router.post(
  "/users/role",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.changeRole,
);

// delete user by id
// DELETE /admin/users
router.delete(
  "/users/:id",
  authMiddleware,
  roleMiddleware("admin"),
  adminController.deleteUser,
);

module.exports = router;
