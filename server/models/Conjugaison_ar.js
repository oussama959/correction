const mongoose = require("mongoose");

const conjugaisonArSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
  },
  temps: {
    type: String,
    required: [true, "Please provide temps"],
    enum: [
      "présent",
      "futur simple",
      "passé composé",
      "imparfait",
      "passé simple",
      "plus-que-parfait",
      "passé antérieur",
      "futur antérieur",
    ],
    trim: true,
  },
  ana: {
    type: String,
    required: [true, "Please provide conjugaison for: ana"],
    trim: true,
  },
  nahnou: {
    type: String,
    required: [true, "Please provide conjugaison for: nahnou"],
    trim: true,
  },
  anta: {
    type: String,
    required: [true, "Please provide conjugaison for: anta"],
    trim: true,
  },
  anti: {
    type: String,
    required: [true, "Please provide conjugaison for: anti"],
    trim: true,
  },
  antoma: {
    type: String,
    required: [true, "Please provide conjugaison for: antoma"],
    trim: true,
  },
  antom: {
    type: String,
    required: [true, "Please provide conjugaison for: antom"],
    trim: true,
  },
  antonna: {
    type: String,
    required: [true, "Please provide conjugaison for: antonna"],
    trim: true,
  },
  howa: {
    type: String,
    required: [true, "Please provide conjugaison for: howa"],
    trim: true,
  },
  hia: {
    type: String,
    required: [true, "Please provide conjugaison for: hia"],
    trim: true,
  },
  houma_m: {
    type: String,
    required: [true, "Please provide conjugaison for: houma_m"],
    trim: true,
  },
  houma_f: {
    type: String,
    required: [true, "Please provide conjugaison for: houma_f"],
    trim: true,
  },
  hom: {
    type: String,
    required: [true, "Please provide conjugaison for: hom"],
    trim: true,
  },
  honna: {
    type: String,
    required: [true, "Please provide conjugaison for: honna"],
    trim: true,
  },
});

conjugaisonArSchema.index({ context: 1, temps: 1 }, { unique: true });

module.exports = mongoose.model("ConjugaisonAr", conjugaisonArSchema);
