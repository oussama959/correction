const express = require("express");
const {
  authUser,
  registerUser,
  logoutUser,
  getUsers
} = require("../controllers/userController.js");

const router = express.Router();


router.get("/:pagenumber/:perpage", getUsers);

router.post("/register", registerUser);
router.post("/login", authUser);
router.post("/logout", logoutUser);

router.get("/",getUsers);

module.exports = router;
