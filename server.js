const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// SAMPLE DATA (name + nickname + age)
let students = [
  { id: 1, name: "Satayu Saechan", nickname: "Pugun", age: 21 },
  { id: 2, name: "Althea Mariz Lindugan", nickname: "Teya", age: 20 },
  { id: 3, name: "Mayveel Rose", nickname: "Rosey", age: 22 },
  { id: 4, name: "Kim Taehyung", nickname: "V", age: 28 },
  { id: 5, name: "David Evans", nickname: "Dave", age: 23 },
  { id: 6, name: "Scarlet Heart", nickname: "Erza", age: 24 }
];


// ================= STUDENT APIs =================
app.get('/', (req, res) => {
  res.send('Student API is running');
});

// GET all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// GET student by ID
app.get('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.json(student);
});

// POST new student
app.post('/api/students', (req, res) => {
  const { name, nickname, age } = req.body;

  if (!name || !nickname || !age) {
    return res.status(400).json({
      message: 'Name, nickname, and age are required'
    });
  }

  const newStudent = {
    id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
    name,
    nickname,
    age
  };

  students.push(newStudent);
  console.log('Added student:', newStudent);
  res.status(201).json(newStudent);
});

// PUT update student
app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const { name, nickname, age } = req.body;

  if (name !== undefined) student.name = name;
  if (nickname !== undefined) student.nickname = nickname;
  if (age !== undefined) student.age = age;

  res.json(student);
});

// DELETE student
app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  console.log('DELETE request id:', id);
  console.log('Current student ids:', students.map(s => s.id));
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const deletedStudent = students.splice(index, 1);
  res.json(deletedStudent[0]);
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
