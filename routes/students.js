const express = require('express');
const router = express.Router();
const studentsController = require('../controllers/studentsController');

// GET all students
router.get('/', studentsController.getAllStudents);

// GET student by ID
router.get('/:id', studentsController.getStudentById);

// POST create new student
router.post('/', studentsController.createStudent);

// PUT update student
router.put('/:id', studentsController.updateStudent);

// DELETE student
router.delete('/:id', studentsController.deleteStudent);

module.exports = router;

