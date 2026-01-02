import { useState, useEffect } from 'react'
import './StudentForm.css'

function StudentForm({ student, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    enrollmentDate: '',
    gpa: ''
  })

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        course: student.course || '',
        enrollmentDate: student.enrollmentDate || '',
        gpa: student.gpa !== null ? student.gpa : ''
      })
    } else {
      setFormData({
        name: '',
        email: '',
        course: '',
        enrollmentDate: '',
        gpa: ''
      })
    }
  }, [student])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.email || !formData.course || !formData.enrollmentDate) {
      alert('Please fill in all required fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address')
      return
    }

    onSubmit({
      name: formData.name,
      email: formData.email,
      course: formData.course,
      enrollmentDate: formData.enrollmentDate,
      gpa: formData.gpa ? parseFloat(formData.gpa) : null
    })
  }

  return (
    <div className="form-container">
      <form className="student-form" onSubmit={handleSubmit}>
        <h2>{student ? 'Edit Student' : 'Add New Student'}</h2>
        
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter student's full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter student's email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course *</label>
          <input
            type="text"
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
            placeholder="Enter course name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="enrollmentDate">Enrollment Date *</label>
          <input
            type="date"
            id="enrollmentDate"
            name="enrollmentDate"
            value={formData.enrollmentDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="gpa">GPA (Optional)</label>
          <input
            type="number"
            id="gpa"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            step="0.01"
            min="0"
            max="4.0"
            placeholder="Enter GPA (0.0 - 4.0)"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {student ? 'Update Student' : 'Add Student'}
          </button>
          <button type="button" className="btn btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default StudentForm

