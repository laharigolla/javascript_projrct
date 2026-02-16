const express = require("express");
const app = express();

app.use(express.json()); // Middleware to parse JSON

// Initialize users array
let users = [];

// CREATE
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };
    users.push(newUser);
    res.send(newUser);
});

// READ
app.get("/users", (req, res) => {
    res.send(users);
});

app.get("/users/:id", (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) {
        return res.status(404).send("User not found");
    }
    res.send(user);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});