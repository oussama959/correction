const express = require("express");
const {
  getOrthographe,
  createOrthographe,
  updateOrthographe,
  deleteOrthographe,
  getOrthographeByContext,
  getOrthographeNoSearch,
  getOrthographeSearch,
} = require("../controllers/orthographeController");

const router = express.Router();

//SIMPLE CRUD
router.get("/", getOrthographe);
router.post("/:lang", createOrthographe);
router.put("/:lang/:id", updateOrthographe);
router.delete("/:lang/:id", deleteOrthographe);

//TO USE
router.post("/context/:lang", getOrthographeByContext);
// router.get("/nosearch/:lang/:perpage/:pagenumber", getOrthographeNoSearch);
// router.post("/search/:lang/:perpage/:pagenumber", getOrthographeSearch);

module.exports = router;
