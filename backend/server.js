const express = require("express");

const cors = require("cors");

const mongoose = require("mongoose");//load mangoose
require("dotenv").config();//allows node js to read .env

const Note = require("./models/Note");//It brings the model we just created into server.js.

const app = express();

app.use(cors());
app.use(express.json());//"Express, parse incoming JSON requests for me."//

const PORT = 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(function() {
        console.log("MongoDB connected successfully!");
    })
    .catch(function(error) {
        console.log("MongoDB connection failed:", error);
    });


const notes = [
    {
        title: "Data Structures & Algorithms",
        subject: "Computer Science",
        semester: "3rd Semester",
        uploader: "Rahul Sharma"
    },
    {
        title: "Applied Linear Algebra",
        subject: "Mathematics",
        semester: "2nd Semester",
        uploader: "Ananya Patel"
    },
    {
        title: "Digital Signal Processing",
        subject: "Electronics",
        semester: "5th Semester",
        uploader: "David Miller"
    }
];

app.get("/", function(req, res) {
    res.send("Notes Sharing Platform Backend is Running!");
});

app.get("/api/notes", async function(req, res) {

    try {

        const notes = await Note.find();//find all notes

        res.json(notes);//send mongodb resukt to frontend

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch notes"
        });

    }

});

app.post("/api/notes", async function(req, res) {

    try {

        const newNote = new Note({
            title: req.body.title,
            subject: req.body.subject,
            semester: req.body.semester,
            uploader: req.body.uploader
        });

        const savedNote = await newNote.save();

        res.status(201).json(savedNote);

    } catch (error) {

        res.status(500).json({
            message: "Failed to save note"
        });

    }

});

app.listen(PORT, function() {
    console.log(`Server is running on http://localhost:${PORT}`);
});

