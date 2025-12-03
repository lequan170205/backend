const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const VocabSchema = new Schema(
  {
    english: {
      type: String,
      required: true,
    },
    germany: {
      type: String,
      required: true,
    },
  },
  { collection: "vocab" }
);

module.exports = mongoose.model("Vocab", VocabSchema);
