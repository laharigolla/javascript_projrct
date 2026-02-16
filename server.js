const express = require('express');
const app = express();

app.use(express.json()); // Middleware to read JSON body

let students = [
    { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
    { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

// 1️⃣ Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// 2️⃣ Get student by ID
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ message: "Student not found" });
    }
});

// 3️⃣ Add new student
app.post('/students', (req, res) => {
    const newStudent = req.body;
    students.push(newStudent);
    res.status(201).json({ message: "Student added", student: newStudent });
});

// 4️⃣ Update student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        students[index] = { ...students[index], ...req.body };
        res.json({ message: "Student updated", student: students[index] });
    } else {
        res.status(404).json({ message: "Student not found" });
    }
});

// 5️⃣ Delete student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        const deleted = students.splice(index, 1);
        res.json({ message: "Student deleted", student: deleted });
    } else {
        res.status(404).json({ message: "Student not found" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
