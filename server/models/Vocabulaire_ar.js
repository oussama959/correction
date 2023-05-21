const mongoose = require("mongoose");

const vocabulaireArSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
    unique: [true, "Context already exists"],
  },
  Definition: {
    type: String,
    required: [true, "Please provide an answer"],
    trim: true,
  },
  Synonyme: {
    type: String,
    trim: true,
  },
  Examples: {
    type: String,
    trim: true,
  },
});

module.exports = mongoose.model("VocabulaireAr", vocabulaireArSchema);
