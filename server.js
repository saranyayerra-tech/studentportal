const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.post("/addStudent", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.redirect("/");
});

app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(3000, () => {
    console.log("Server Running");
    console.log("http://localhost:3000");
});