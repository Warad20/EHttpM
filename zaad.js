const express = require("express");
const Zaad = express();

Zaad.use(express.json());
const login = (req, res, next) => {
  console.log("frist middel ware");
  next();
};
Zaad.use(login);
Zaad.get("/", (req, res) => {
  res.send("hello dear user");
});

const blance = [
  {
    blance: "your blance is :400,000",
  },
];

Zaad.get("/", (req, res) => {
  res.send("welcome Zaad service");
});

Zaad.get("/blance", (req, res) => {
  res.send(blance);
});

Zaad.post("/blance", (req, res) => {
  res.send("hadhaa kugu file kuguma jiro sorry");
});

Zaad.listen(3000, () => {
  console.log("Server is running from port 3000");
});

Zaad.post("/students", (req, res) => {
  students.push(newStudent);

  res.json(newStudent);
});

// PUT -
Zaad.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  student.name = req.body.name;
  student.age = req.body.age;

  res.json(student);
});

// PATCH
Zaad.patch("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  Object.assign(student, req.body);

  res.json(student);
});

// DELETE - Remove student
Zaad.delete("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.send("Student not found");
  }

  students = students.filter((s) => s.id !== Number(req.params.id));

  res.json({
    message: "Student deleted",
    data: student,
  });
});
