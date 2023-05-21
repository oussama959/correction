const express = require("express");
const {
  getVocabulaire,
  createVocabulaire,
  updateVocabulaire,
  deleteVocabulaire,
  getVocabulaireByContext,
  getVocabulaireNoSearch,
  getVocabulaireSearch,
} = require("../controllers/vocabulaireController");

const router = express.Router();

//SIMPLE CRUD
// router.get("/:lang", getVocabulaire);
// router.post("/:lang", createVocabulaire);
// router.put("/:lang/:id", updateVocabulaire);
// router.delete("/:lang/:id", deleteVocabulaire);

//TO USE
router.post("/context/:lang", getVocabulaireByContext);
// router.get("/nosearch/:lang/:perpage/:pagenumber", getVocabulaireNoSearch);
// router.post("/search/:lang/:perpage/:pagenumber", getVocabulaireSearch);

module.exports = router;
