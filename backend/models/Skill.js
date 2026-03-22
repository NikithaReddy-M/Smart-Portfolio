const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    name:String,
    file:String
});

module.exports = mongoose.model("Skill", skillSchema);