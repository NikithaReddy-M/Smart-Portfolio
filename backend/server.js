const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ================= DB =================
mongoose.connect("mongodb://127.0.0.1:27017/smart_portfolio")
.then(()=>console.log("MongoDB Connected 🔥"))
.catch(err=>console.log(err));

// ================= SECRET =================
const SECRET = "secretkey";

// ================= MODELS =================
const User = require("./models/User");
const Project = require("./models/Project");
const Skill = require("./models/Skill");
const Certificate = require("./models/Certificate");
const Achievement = require("./models/Achievement");

// ================= FILE UPLOAD =================
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/");
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// ================= AUTH =================

// REGISTER
app.post("/register", async (req,res)=>{
    const hash = await bcrypt.hash(req.body.password,10);
    const user = new User({email:req.body.email,password:hash});
    await user.save();
    res.send("Registered");
});

// LOGIN
app.post("/login", async (req,res)=>{
    const user = await User.findOne({email:req.body.email});
    if(!user) return res.status(400).send("User not found");

    const valid = await bcrypt.compare(req.body.password,user.password);
    if(!valid) return res.status(400).send("Wrong password");

    const token = jwt.sign({id:user._id},SECRET);
    res.json({token});
});

// ================= PROJECT =================

app.post("/addProject", upload.single("file"), async (req,res)=>{
    const p = new Project({
        title:req.body.title,
        description:req.body.description,
        file:req.file ? req.file.filename : ""
    });
    await p.save();
    res.send("Project Added");
});

app.get("/projects", async (req,res)=>{
    res.json(await Project.find());
});

app.delete("/deleteProject/:id", async (req,res)=>{
    await Project.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.put("/updateProject/:id", async (req,res)=>{
    await Project.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// ================= SKILLS =================

app.post("/addSkill", upload.single("file"), async (req,res)=>{
    const s = new Skill({
        name:req.body.name,
        file:req.file ? req.file.filename : ""
    });
    await s.save();
    res.send("Skill Added");
});

app.get("/skills", async (req,res)=>{
    res.json(await Skill.find());
});

app.delete("/deleteSkill/:id", async (req,res)=>{
    await Skill.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.put("/updateSkill/:id", async (req,res)=>{
    await Skill.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// ================= CERTIFICATES =================

app.post("/addCertificate", upload.single("file"), async (req,res)=>{
    const c = new Certificate({
        title:req.body.title,
        file:req.file ? req.file.filename : ""
    });
    await c.save();
    res.send("Certificate Added");
});

app.get("/certificates", async (req,res)=>{
    res.json(await Certificate.find());
});

app.delete("/deleteCertificate/:id", async (req,res)=>{
    await Certificate.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.put("/updateCertificate/:id", async (req,res)=>{
    await Certificate.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// ================= ACHIEVEMENTS =================

app.post("/addAchievement", upload.single("file"), async (req,res)=>{
    const a = new Achievement({
        text:req.body.text,
        file:req.file ? req.file.filename : ""
    });
    await a.save();
    res.send("Achievement Added");
});

app.get("/achievements", async (req,res)=>{
    res.json(await Achievement.find());
});

app.delete("/deleteAchievement/:id", async (req,res)=>{
    await Achievement.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

app.put("/updateAchievement/:id", async (req,res)=>{
    await Achievement.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

// ================= SERVER =================
app.listen(5000, ()=>{
    console.log("Server running on port 5000 🚀");
});