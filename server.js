
import express from"express"
import cors from "cors"
import path from "path"
import mongoose from "mongoose";
import dotenv from "dotenv"
import { fileURLToPath } from "url";
import { title } from "process";
import multer from "multer"
import Contact from "./models/contact.js";
import nodemailer from "nodemailer";

dotenv.config();

const app = express()
// __dirname for ES modules
const __filename =
fileURLToPath(import.meta.url);
const __dirname = 
path.dirname(__filename)
//middleware
app.use(cors())
app.use(express.json())
app.use(express.static("public"))
//multer filename
const storage = multer.diskStorage({
    destination:(req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        console.log(file)
        const cleanName =
        file.originalname.replace(/\s+/g, "-");
        cb(null, Date.now() + "-" + file.cleanName);
    }
});
const upload = multer({storage});
//server uploads folder
import Song from "./models/song.js";




app.use("/uploads", express.static(path.join(__dirname, "uploads")))
app.post("/api/upload", upload.fields([
    {name:"audio"},
    {name:"cover"}
]), async(req, res) => {
    console.log(req.files)
    const song = new Song ({
        title:req.body.title,
        audio:"/uploads/" + req.files.audio[0].filename,
        cover:"/uploads/" + req.files.cover[0].filename

    });
    await song.save();
    console.log(song);
    res.json({
        message:"Song uploaded successfully", song
    });
});
//route
app.get("/api/songs", async (req, res) => {
    const songs = await Song.find().sort({_id: -1});
    res.json(songs);
});
//port
const PORT = process.env.PORT|| 5000; 
app.listen(PORT, () => {console.log(`Serevr running on port ${PORT}`);
});
//mongoDB connection
mongoose.connect(process.env.MONGO_URL).then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
//Like a song
app.put("/api/songs/:id/like", async(req, res) => {
    const song = await Song.findByIdAndUpdate(
        req.params.id,
        { $inc: {likes: 1 } },
        { new: true}
    );
});
// Deleting a song
app.delete("/api/songs/:id", async(req, res) => {
    const song = await Song.findById(req.params.id);
    await Song.findByIdAndDelete(req.params.id);
    res.json({message: "Song deleted successfully!"});
});
//play a song
app.put("/api/songs/:id/play", async(req, res) => {
    const song = await Song.findByIdAndUpdate(
        req.params.id,
        { $inc: {plays: 1 } },
        { new: true}
    );
    res.json(song)
});
//Admin login
app.post("/api/admin/login", (req, res) => {
    const {username, password}=req.body;
    if (username === process.env.ADMIN_USER &&
        password === process.env.ADMIN_PASS) {
            res.json({success: true, token: "centius-admin-token"});
        } else {
            res.status(401).json({success: false, message: "Invalid Credentials"});
        }

});
// contact route
app.post("/api/contact", async (req, res) => {
    try {
        const {name, email, message} = req.body;
        //basic validation
        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required!!"
            });
        }
        if (message.length <10) {
            return res.status(400).json({
                message: "Message too short!!"
            });
        }
    const transporter = 
    nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "New contact message",
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
        
    });
    // save email to mongoDB
    const newMessage = new Contact({name, email, message});
    await newMessage.save();
    
    // sends message (successful or failed)
    res.status(200).json({message: "Message sent successfully...!"});
    } catch (error) {
        console.error("Contact Error:", error);
        res.status(500).json({
            message: "Server error.Try again later!!" })
    }        
});
// admin pannel message route
app.get("/api/message", async (req, res) => {
    try {
    const message = await
    Contact.find().sort({createdAt: -1 });
    res.json(message);
    } catch (error) {
        console.error("message error:", error);
        res.status(500).json({message:"Server error"});
    }
});