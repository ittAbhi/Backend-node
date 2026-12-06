// Import the Express framework
const express = require('express');

// Create an Express application
const app = express();

// req => Request object (data received from client)
// res => Response object (send response to client)

// GET route for the home page
app.get("/", (req, res) => {
    res.send("Hello!");
});

// GET route for the about page
app.get("/about", (req, res) => {
    res.send("About page!");
});

// Start the server on port 3000
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});