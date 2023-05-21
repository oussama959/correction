const express = require("express");
const {
  getConjugaison,
  createConjugaison,
  updateConjugaison,
  deleteConjugaison,
  getConjugaisonByContext,
  getConjugaisonNoSearch,
  getConjugaisonSearch,
} = require("../controllers/conjugaisonController");

const router = express.Router();

//SIMPLE CRUD
// router.get("/:lang", getConjugaison);
// router.post("/:lang", createConjugaison);
// router.put("/:lang/:id", updateConjugaison);
// router.delete("/:lang/:id", deleteConjugaison);

// TO USE
router.post("/context/:lang", getConjugaisonByContext);
// router.get("/nosearch/:lang/:perpage/:pagenumber", getConjugaisonNoSearch);
// router.post("/search/:lang/:perpage/:pagenumber", getConjugaisonSearch);

module.exports = router;
