const { Router } = require("express");

const userController = require("../controllers/userController");

const router = new Router();

// create user
// POST  auth/register
router.post("/register", userController.createUser);

// handle login user
// POST auth/login
router.post("/login", userController.handleLogin);

// handle forgotPassword
// POST /auth/forgot-pass
router.post("/forgot-pass", userController.handleForgotPassword);

// handle reset password
// POST /auth/reset-pass/:token
router.post("/reset-pass/:token", userController.handleResetPass);

module.exports = router;
