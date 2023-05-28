const mongoose = require("mongoose");

const notfoundSchema = new mongoose.Schema(
  {
    context: {
      type: String,
      required: [true, "Please provide a context"],
      trim: true,
      unique: [true, "Context already exists"],
    },
    language: {
      type: String,
      required: [true, "Please provide a language"],
      enum: ["en", "fr", "ar", "de"],
      trim: true,
    },
    type: {
      type: String,
      required: [true, "Please provide a type"],
      enum: ["grammaire", "conjugaison", "orthographe", "vocabulaire"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Notfound", notfoundSchema);
