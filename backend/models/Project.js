const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title:String,
    description:String,
    file:String
});

module.exports = mongoose.model("Project", projectSchema);