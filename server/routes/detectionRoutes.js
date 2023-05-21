const express = require("express");
const {
  getLanguage,
  getGrammar,
} = require("../controllers/detectionController");

const router = express.Router();

//TO USE
router.post("/language", getLanguage);
router.post("/grammar", getGrammar);

module.exports = router;
