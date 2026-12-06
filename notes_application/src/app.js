const express = require('express');

const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Temporary storage for notes (data will be lost when server restarts)
const notes = [];

// POST /notes
// Create a new note and store it in the notes array
app.post('/notes', (req, res) => {

    // Get the note data sent by the client and store it
    notes.push(req.body);

    // Send a success response with status code 201 (Created)
    res.status(201).json({
        message: "Note created successfully",
        note: req.body
    });
});

// GET /notes
// Fetch all notes stored in the notes array
app.get('/notes', (req, res) => {

    // Send all notes with status code 200 (OK)
    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    });
});

// Export the Express app so server.js can start the server
module.exports = app;