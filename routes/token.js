const { Router } = require("express");

const tokenController = require("../controllers/tokenController");

const router = new Router();

router.post("/refresh-token", tokenController.getNewAccessToken);
router.post("/log-out", tokenController.handleLogout);

module.exports = router;
