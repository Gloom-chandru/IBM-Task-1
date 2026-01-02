import './StudentsTable.css'

function StudentsTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found. Add your first student!</p>
      </div>
    )
  }

  return (
    <div className="table-container">
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Enrollment Date</th>
            <th>GPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.enrollmentDate}</td>
              <td>{student.gpa !== null ? student.gpa.toFixed(2) : 'N/A'}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn btn-edit"
                    onClick={() => onEdit(student)}
                    title="Edit student"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => onDelete(student.id)}
                    title="Delete student"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentsTable

