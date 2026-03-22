const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
    text:String,
    file:String
});

module.exports = mongoose.model("Achievement", achievementSchema);