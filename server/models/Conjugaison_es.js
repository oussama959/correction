const mongoose = require("mongoose");

const conjugaisonEsSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
  },
  temps: {
    type: String,
    required: [true, "Please provide temps"],
    enum: ["presente", "pasado", "futuro"],
    trim: true,
  },
  yo: {
    type: String,
    required: [true, "Please provide conjugaison for: yo"],
    trim: true,
  },
  tu: {
    type: String,
    required: [true, "Please provide conjugaison for: tu"],
    trim: true,
  },
  el: {
    type: String,
    required: [true, "Please provide conjugaison for: el"],
    trim: true,
  },
  ella: {
    type: String,
    required: [true, "Please provide conjugaison for: ella"],
    trim: true,
  },
  esa: {
    type: String,
    required: [true, "Please provide conjugaison for: esa"],
    trim: true,
  },
  nosotros: {
    type: String,
    required: [true, "Please provide conjugaison for: nosotros"],
    trim: true,
  },
  nosotras: {
    type: String,
    required: [true, "Please provide conjugaison for: nosotras"],
    trim: true,
  },
  vosotros: {
    type: String,
    required: [true, "Please provide conjugaison for: vosotros"],
    trim: true,
  },
  vosotras: {
    type: String,
    required: [true, "Please provide conjugaison for: vosotras"],
    trim: true,
  },
  ellos: {
    type: String,
    required: [true, "Please provide conjugaison for: ellos"],
    trim: true,
  },
  ellas: {
    type: String,
    required: [true, "Please provide conjugaison for: ellas"],
    trim: true,
  },
});

conjugaisonEsSchema.index({ context: 1, temps: 1 }, { unique: true });

module.exports = mongoose.model("ConjugaisonEs", conjugaisonEsSchema);
