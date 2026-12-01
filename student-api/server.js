
const express = require("express");

const app = express();

const PORT = 8000;

// Middleware
app.use(express.json());

// Temporary student data
let students = [
    { id: 1, name: "Ram", age: 20, course: "CSIT" },
    { id: 2, name: "Sita", age: 21, course: "BCA" },
    { id: 3, name: "Hari", age: 22, course: "CSIT" }
];

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Student API"
    });
});

// GET all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// POST - Create student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    if (!name || age === undefined || !course) {
        return res.status(400).json({
            message: "Name, age and course are required"
        });
    }

    const newStudent = {
        id: Date.now(),
        name,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully",
        data: newStudent
    });
});

// PUT - Replace student details
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, course } = req.body;

    if (!name || age === undefined || !course) {
        return res.status(400).json({
            message: "Name, age and course are required"
        });
    }

    students[index] = { id, name, age, course };

    res.json({
        message: "Student updated successfully",
        data: students[index]
    });
});

// PATCH - Partially update student
app.patch("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, course } = req.body;

    if (name !== undefined) student.name = name;
    if (age !== undefined) student.age = age;
    if (course !== undefined) student.course = course;

    res.json({
        message: "Student updated successfully",
        data: student
    });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const studentExists = students.some(s => s.id === id);

    if (!studentExists) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
 