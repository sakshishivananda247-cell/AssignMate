const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));
let assignments = [];

app.get("/api/assignments", function(req, res) {
    res.send(assignments);
});

app.post("/api/assignments", function(req, res) {
    let assignment = req.body;

    assignments.push(assignment);

    res.send("Assignment added successfully");
});

app.put("/api/assignments/:index", function(req, res) {
    let index = req.params.index;

    assignments[index] = req.body;

    res.send("Assignment updated successfully");
});

app.delete("/api/assignments/:index", function(req, res) {
    let index = req.params.index;

    assignments.splice(index, 1);

    res.send("Assignment deleted successfully");
});

app.listen(3000, function() {
    console.log("Server running on port 3000");
});