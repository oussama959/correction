const mongoose = require("mongoose");

const grammaireArSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
    unique: [true, "Context already exists"],
  },
  answer: {
    type: String,
    required: [true, "Please provide an answer"],
    trim: true,
  },
  examples: [
    {
      type: String,
      trim: true,
    },
  ],
});

module.exports = mongoose.model("GrammaireAr", grammaireArSchema);
