// In-memory data store (in production, use a database)
let students = [
  { 
    id: 1, 
    name: 'John Doe', 
    email: 'john.doe@example.com', 
    course: 'Computer Science',
    enrollmentDate: '2024-01-15',
    gpa: 3.8
  },
  { 
    id: 2, 
    name: 'Jane Smith', 
    email: 'jane.smith@example.com', 
    course: 'Electrical Engineering',
    enrollmentDate: '2024-02-01',
    gpa: 3.9
  },
  { 
    id: 3, 
    name: 'Bob Johnson', 
    email: 'bob.johnson@example.com', 
    course: 'Business Administration',
    enrollmentDate: '2024-01-20',
    gpa: 3.7
  }
];

let nextId = 4;

// GET all students
const getAllStudents = (req, res) => {
  res.json({
    success: true,
    count: students.length,
    data: students
  });
};

// GET student by ID
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(student => student.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  res.json({
    success: true,
    data: student
  });
};

// POST create new student
const createStudent = (req, res) => {
  const { name, email, course, enrollmentDate, gpa } = req.body;

  // Validation
  if (!name || !email || !course || !enrollmentDate) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, course, and enrollment date'
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address'
    });
  }

  // Check if email already exists
  const emailExists = students.some(student => student.email === email);
  if (emailExists) {
    return res.status(400).json({
      success: false,
      message: 'Email already exists'
    });
  }

  const newStudent = {
    id: nextId++,
    name,
    email,
    course,
    enrollmentDate,
    gpa: gpa !== undefined ? parseFloat(gpa) : null
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student created successfully',
    data: newStudent
  });
};

// PUT update student
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, course, enrollmentDate, gpa } = req.body;

  const studentIndex = students.findIndex(student => student.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  // Email validation if email is being updated
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    // Check if email already exists (excluding current student)
    const emailExists = students.some(
      student => student.email === email && student.id !== id
    );
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
  }

  // Update student (only update provided fields)
  if (name) students[studentIndex].name = name;
  if (email) students[studentIndex].email = email;
  if (course) students[studentIndex].course = course;
  if (enrollmentDate) students[studentIndex].enrollmentDate = enrollmentDate;
  if (gpa !== undefined) students[studentIndex].gpa = gpa !== null ? parseFloat(gpa) : null;

  res.json({
    success: true,
    message: 'Student updated successfully',
    data: students[studentIndex]
  });
};

// DELETE student
const deleteStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const studentIndex = students.findIndex(student => student.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];

  res.json({
    success: true,
    message: 'Student deleted successfully',
    data: deletedStudent
  });
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};

