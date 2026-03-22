const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
    title:String,
    file:String
});

module.exports = mongoose.model("Certificate", certificateSchema);