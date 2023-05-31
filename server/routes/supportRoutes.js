const express = require("express");
const {
  getAllComments,
  createComment,
} = require("../controllers/supportController");

const router = express.Router();

//SIMPLE CRUD
router.get("/comments", getAllComments);
router.post("/comments", createComment);

module.exports = router;
