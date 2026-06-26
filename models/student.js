const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    roll: Number,
    department: String
});

module.exports = mongoose.model("Student", studentSchema);