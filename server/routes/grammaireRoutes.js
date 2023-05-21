const express = require("express");
const {
  getGrammaire,
  createGrammaire,
  updateGrammaire,
  deleteGrammaire,
  getGrammaireByContext,
  getGrammaireNoSearch,
  getGrammaireSearch,
} = require("../controllers/grammaireController");

const router = express.Router();

//SIMPLE CRUD
// router.get("/:lang", getGrammaire);
// router.post("/:lang", createGrammaire);
// router.put("/:lang/:id", updateGrammaire);
// router.delete("/:lang/:id", deleteGrammaire);

//TO USE
router.post("/context/:lang", getGrammaireByContext);
// router.get("/nosearch/:lang/:perpage/:pagenumber", getGrammaireNoSearch);
// router.post("/search/:lang/:perpage/:pagenumber", getGrammaireSearch);

module.exports = router;
