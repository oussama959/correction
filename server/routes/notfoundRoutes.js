const express = require("express");
const {
  getNotfound,
  deleteNotfound,
  getPagination,
} = require("../controllers/notfound");

const router = express.Router();

//SIMPLE CRUD
router.get("/", getNotfound);
router.delete("/:id", deleteNotfound);

router.get("/pagination/:perpage/:pagenumber", getPagination);

module.exports = router;
