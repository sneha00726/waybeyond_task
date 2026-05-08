const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  title: String,
  content: String
}, { timestamps: true });

module.exports = mongoose.model("Note", noteSchema);
