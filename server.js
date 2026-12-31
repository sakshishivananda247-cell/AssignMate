const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

let assignments = [];

// Display homepage
app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Get all assignments
app.get("/api/assignments", function(req, res) {
    res.send(assignments);
});

// Add assignment
app.post("/api/assignments", function(req, res) {
    let assignment = req.body;
    assignments.push(assignment);
    res.send("Assignment added successfully");
});

// Update assignment
app.put("/api/assignments/:index", function(req, res) {
    let index = req.params.index;
    assignments[index] = req.body;
    res.send("Assignment updated successfully");
});

// Delete assignment
app.delete("/api/assignments/:index", function(req, res) {
    let index = req.params.index;
    assignments.splice(index, 1);
    res.send("Assignment deleted successfully");
});

// Start server
if (require.main === module) {
    app.listen(3000, function() {
        console.log("Server running on port 3000");
    });
}

module.exports = app;