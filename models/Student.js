const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  room: Number,
});

module.exports = mongoose.model("Student", studentSchema);
