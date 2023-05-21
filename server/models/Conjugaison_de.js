const mongoose = require("mongoose");

const conjugaisonDeSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
  },
  temps: {
    type: String,
    required: [true, "Please provide temps"],
    enum: [
      "Präsens",
      "Perfekt",
      "Präteritum",
      "Plusquamperfekt",
      "Futur1",
      "Futur2",
    ],
    trim: true,
  },
  ich: {
    type: String,
    required: [true, "Please provide conjugaison for: ich"],
    trim: true,
  },
  du: {
    type: String,
    required: [true, "Please provide conjugaison for: du"],
    trim: true,
  },
  er: {
    type: String,
    required: [true, "Please provide conjugaison for: er"],
    trim: true,
  },
  sie_1: {
    type: String,
    required: [true, "Please provide conjugaison for: sie_1"],
    trim: true,
  },
  es: {
    type: String,
    required: [true, "Please provide conjugaison for: es"],
    trim: true,
  },
  wir: {
    type: String,
    required: [true, "Please provide conjugaison for: wir"],
    trim: true,
  },
  ihr: {
    type: String,
    required: [true, "Please provide conjugaison for: ihr"],
    trim: true,
  },
  sie_2: {
    type: String,
    required: [true, "Please provide conjugaison for: sie_2"],
    trim: true,
  },
  sie_3: {
    type: String,
    required: [true, "Please provide conjugaison for: sie_3"],
    trim: true,
  },
});

conjugaisonDeSchema.index({ context: 1, temps: 1 }, { unique: true });

module.exports = mongoose.model("ConjugaisonDe", conjugaisonDeSchema);
