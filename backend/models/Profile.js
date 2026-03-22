const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    bio:String,
    image:String
});

module.exports = mongoose.model("Profile", profileSchema);