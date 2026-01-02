import { useState, useEffect } from 'react'
import './App.css'
import StudentsTable from './components/StudentsTable'
import StudentForm from './components/StudentForm'
import { getStudents, createStudent, updateStudent, deleteStudent } from './services/api'

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingStudent, setEditingStudent] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const response = await getStudents()
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
      alert('Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (studentData) => {
    try {
      await createStudent(studentData)
      await fetchStudents()
      setShowForm(false)
      alert('Student created successfully!')
    } catch (error) {
      console.error('Error creating student:', error)
      alert(error.message || 'Failed to create student')
    }
  }

  const handleUpdate = async (id, studentData) => {
    try {
      await updateStudent(id, studentData)
      await fetchStudents()
      setEditingStudent(null)
      setShowForm(false)
      alert('Student updated successfully!')
    } catch (error) {
      console.error('Error updating student:', error)
      alert(error.message || 'Failed to update student')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id)
        await fetchStudents()
        alert('Student deleted successfully!')
      } catch (error) {
        console.error('Error deleting student:', error)
        alert('Failed to delete student')
      }
    }
  }

  const handleEdit = (student) => {
    setEditingStudent(student)
    setShowForm(true)
  }

  const handleCancel = () => {
    setEditingStudent(null)
    setShowForm(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Management System</h1>
        <p>CRUD Operations with React & Express</p>
      </header>

      <main className="app-main">
        <div className="actions-bar">
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingStudent(null)
              setShowForm(true)
            }}
          >
            + Add New Student
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={fetchStudents}
            disabled={loading}
          >
            🔄 Refresh
          </button>
        </div>

        {showForm && (
          <StudentForm
            student={editingStudent}
            onSubmit={editingStudent ? (data) => handleUpdate(editingStudent.id, data) : handleCreate}
            onCancel={handleCancel}
          />
        )}

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : (
          <StudentsTable
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
}

export default App
