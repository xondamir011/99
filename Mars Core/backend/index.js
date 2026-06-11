const express = require("express");
const cors = require("cors");

const mentors = require("./data/mentors");
const groups = require("./data/group");
const students = require("./data/student");

const app = express();
app.use(cors());
app.use(express.json());

let attendance = [];

app.post("/login", (req, res) => {
  const { login, password } = req.body;

  const mentor = mentors.find((m) => m.login === login && m.password === password);

  if (!mentor) {
    return res.status(401).json({ message: "Login yoki parol xato" });
  }

  res.json({
    mentorId: mentor.id,
    fullname: mentor.fullname
  });
});

app.get("/groups", (req, res) => {
  const mentorId = req.query.mentorId;

  if (!mentorId) {
    return res.json([]);
  }

  const filtered = groups.filter(
    (g) => g.mentorId == mentorId
  );

  res.json(filtered);
});

app.get("/groups/:id", (req, res) => {
  const group = groups.find(g => g.id == req.params.id);

  if (!group) {
    return res.status(404).json({ message: "Group topilmadi" });
  }

  res.json(group);
});

app.get("/mentor/:groupId", (req, res) => {
  const group = groups.find(g => g.id == req.params.groupId);

  if (!group) {
    return res.status(404).json({ message: "Group topilmadi" });
  }

  const mentor = mentors.find(m => m.id == group.mentorId);

  res.json(mentor || {});
});

app.get("/students/:groupId", (req, res) => {
    const filtered = students.filter(s => s.groupId == req.params.groupId);

  res.json(filtered);
});

app.get("/coins/:groupId", (req, res) => {
  const filtered = students.filter(
    s => s.groupId == req.params.groupId
  );

  const total = filtered.reduce(
    (sum, s) => sum + (s.coin || 0),
    0
  );

  res.json({ totalCoins: total });
});

app.post("/coins/add", (req, res) => {
  const { studentId, amount } = req.body;

  const student = students.find(s => s.id == studentId);

  if (!student) {
    return res.status(404).json({ message: "Student topilmadi" });
  }

  student.coin += Number(amount);

  res.json(student);
});

app.post("/attendance", (req, res) => {
  const { studentId, date, status } = req.body;

  attendance.push({
    id: Date.now(),
    studentId,
    date,
    status
  });

  res.json({ ok: true });
});

app.get("/attendance/:studentId", (req, res) => {
  const data = attendance.filter(a => a.studentId == req.params.studentId);

  res.json(attendance.filter(a => a.studentId == req.params.studentId));
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});