const { Router } = require("express");

const authMiddleware = require("../middlewares/auth");
const avatarController = require("../controllers/avatarController");

const router = new Router();

// add avatar
router.post("/users/me/avatar", authMiddleware, avatarController.addAvatar);

// delete avatar
router.delete(
  "/users/me/avatar",
  authMiddleware,
  avatarController.deleteAvatar,
);

module.exports = router;
