const API_BASE_URL = 'http://localhost:5001/api/students'

// Helper function to handle API responses
const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type')
  
  if (!response.ok) {
    // Check if response is JSON
    if (contentType && contentType.includes('application/json')) {
      const error = await response.json()
      throw new Error(error.message || `Error: ${response.status} ${response.statusText}`)
    } else {
      // If not JSON, it's likely an HTML error page
      const text = await response.text()
      throw new Error(`Server error: ${response.status} ${response.statusText}. Make sure the backend server is running on port 5000.`)
    }
  }
  
  // Check if response is JSON before parsing
  if (contentType && contentType.includes('application/json')) {
    return response.json()
  } else {
    throw new Error('Response is not JSON. Make sure the backend server is running correctly.')
  }
}

export const getStudents = async () => {
  try {
    const response = await fetch(API_BASE_URL)
    return await handleResponse(response)
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to the server. Please make sure the backend server is running on http://localhost:5000')
    }
    throw error
  }
}

export const getStudentById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`)
    return await handleResponse(response)
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to the server. Please make sure the backend server is running on http://localhost:5000')
    }
    throw error
  }
}

export const createStudent = async (studentData) => {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    })
    return await handleResponse(response)
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to the server. Please make sure the backend server is running on http://localhost:5000')
    }
    throw error
  }
}

export const updateStudent = async (id, studentData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(studentData),
    })
    return await handleResponse(response)
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to the server. Please make sure the backend server is running on http://localhost:5000')
    }
    throw error
  }
}

export const deleteStudent = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    })
    return await handleResponse(response)
  } catch (error) {
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('Cannot connect to the server. Please make sure the backend server is running on http://localhost:5000')
    }
    throw error
  }
}
