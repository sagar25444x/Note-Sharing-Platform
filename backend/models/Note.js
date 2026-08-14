const mongoose = require("mongoose"); //using mangoose in this file

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    semester: {
        type: String,
        required: true
    },

    uploader: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("Note", noteSchema);