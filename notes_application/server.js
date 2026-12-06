// Import the Express application from src/app.js
const app = require("./src/app");

// Start the server and listen for incoming requests on port 3000
app.listen(3000, () => {

    // This callback executes once the server starts successfully
    console.log("Server is running on port: 3000!");
});