const express = require("express");
const router = express.Router();

const {
  register,
  login,getUser
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

router.post("/register", register);

router.post("/login", login);
router.get("/users",protect, getUser);

router.get("/profile", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

module.exports = router;
