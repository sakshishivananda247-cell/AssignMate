const { test, before, after } = require("node:test");
const assert = require("node:assert");
const app = require("../server");

let server;
let baseURL;

before(async function() {
    server = app.listen(0);

    await new Promise(function(resolve) {
        server.once("listening", resolve);
    });

    baseURL = `http://localhost:${server.address().port}`;
});

after(function() {
    server.close();
});

// Test 1: Check homepage
test("Homepage should load successfully", async function() {
    const response = await fetch(baseURL + "/");

    assert.strictEqual(response.status, 200);
});

// Test 2: Check assignment creation
test("Should add an assignment successfully", async function() {
    const response = await fetch(baseURL + "/api/assignments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: "Python Assignment",
            subject: "Python",
            dueDate: "2027-01-10",
            priority: "Medium"
        })
    });

    assert.strictEqual(response.status, 200);

    const message = await response.text();

    assert.strictEqual(message, "Assignment added successfully");
});