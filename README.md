# Student Management System

A full-stack Student Management System with CRUD (Create, Read, Update, Delete) operations. Built with Node.js/Express backend and a professional React frontend.

## Features

### Backend
- ✅ Create new students
- ✅ Read all students or a specific student by ID
- ✅ Update existing students
- ✅ Delete students
- ✅ Email validation
- ✅ Duplicate email checking
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled for frontend

### Frontend
- ✅ Modern React UI with Vite
- ✅ Professional table display for all students
- ✅ Create new students with form
- ✅ Edit existing students
- ✅ Delete students with confirmation
- ✅ Student fields: Name, Email, Course, Enrollment Date, GPA
- ✅ Responsive design
- ✅ Real-time data updates

## Project Structure

```
ibm/
├── server.js                 # Main server file
├── routes/
│   └── students.js          # Student routes
├── controllers/
│   └── studentsController.js # Student controller logic
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── StudentsTable.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── *.css        # Component styles
│   │   ├── services/        # API service
│   │   │   └── api.js
│   │   ├── App.jsx          # Main App component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── vite.config.js
├── package.json
├── .gitignore
└── README.md
```

## Installation

### Backend Setup

1. Install backend dependencies:
```bash
npm install
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

## Running the Application

### Start Backend Server

From the root directory:

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The backend server will start on `http://localhost:5000`

### Start Frontend Application

From the `frontend` directory:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173` and automatically open in your browser.

### Running Both Servers

You need to run both servers simultaneously:

1. **Terminal 1** (Backend):
   ```bash
   npm run dev
   ```

2. **Terminal 2** (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

Then open `http://localhost:5173` in your browser to see the React application.

## API Endpoints

### Base URL
```
http://localhost:5000/api/students
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

### Student Data Model

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "course": "Computer Science",
  "enrollmentDate": "2024-01-15",
  "gpa": 3.8
}
```

## Testing with Postman

### 1. Get All Students
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/students`
- **Headers**: None required
- **Body**: None

**Expected Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "course": "Computer Science",
      "enrollmentDate": "2024-01-15",
      "gpa": 3.8
    },
    ...
  ]
}
```

### 2. Get Student by ID
- **Method**: `GET`
- **URL**: `http://localhost:5000/api/students/1`
- **Headers**: None required
- **Body**: None

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "course": "Computer Science",
    "enrollmentDate": "2024-01-15",
    "gpa": 3.8
  }
}
```

### 3. Create New Student
- **Method**: `POST`
- **URL**: `http://localhost:5000/api/students`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com",
  "course": "Data Science",
  "enrollmentDate": "2024-03-01",
  "gpa": 3.9
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 4,
    "name": "Alice Johnson",
    "email": "alice.johnson@example.com",
    "course": "Data Science",
    "enrollmentDate": "2024-03-01",
    "gpa": 3.9
  }
}
```

### 4. Update Student
- **Method**: `PUT`
- **URL**: `http://localhost:5000/api/students/1`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "John Doe Updated",
  "gpa": 3.95
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 1,
    "name": "John Doe Updated",
    "email": "john.doe@example.com",
    "course": "Computer Science",
    "enrollmentDate": "2024-01-15",
    "gpa": 3.95
  }
}
```

### 5. Delete Student
- **Method**: `DELETE`
- **URL**: `http://localhost:5000/api/students/1`
- **Headers**: None required
- **Body**: None

**Expected Response:**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "course": "Computer Science",
    "enrollmentDate": "2024-01-15",
    "gpa": 3.8
  }
}
```

## Postman Collection Setup

1. Open Postman
2. Create a new Collection named "Student Management API"
3. Add the following requests:

### Request 1: Get All Students
- Method: GET
- URL: `http://localhost:5000/api/students`

### Request 2: Get Student by ID
- Method: GET
- URL: `http://localhost:5000/api/students/1`

### Request 3: Create Student
- Method: POST
- URL: `http://localhost:5000/api/students`
- Headers: `Content-Type: application/json`
- Body: Select "raw" and "JSON", then paste:
```json
{
  "name": "Test Student",
  "email": "test.student@example.com",
  "course": "Computer Science",
  "enrollmentDate": "2024-03-15",
  "gpa": 3.8
}
```

### Request 4: Update Student
- Method: PUT
- URL: `http://localhost:5000/api/students/1`
- Headers: `Content-Type: application/json`
- Body: Select "raw" and "JSON", then paste:
```json
{
  "name": "Updated Test Student",
  "gpa": 3.95
}
```

### Request 5: Delete Student
- Method: DELETE
- URL: `http://localhost:5000/api/students/1`

## Error Responses

### 404 - Student Not Found
```json
{
  "success": false,
  "message": "Student not found"
}
```

### 400 - Bad Request (Missing Fields)
```json
{
  "success": false,
  "message": "Please provide name, email, course, and enrollment date"
}
```

### 400 - Invalid Email
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

### 400 - Duplicate Email
```json
{
  "success": false,
  "message": "Email already exists"
}
```

## Frontend Features

### Students Table
- Displays all students in a professional table format
- Shows ID, Name, Email, Course, Enrollment Date, and GPA
- Edit and Delete buttons for each student
- Responsive design for mobile devices

### Create/Edit Form
- Clean form interface for creating new students
- Edit existing students by clicking the Edit button
- Form validation (email format, required fields)
- Date picker for enrollment date
- Optional GPA field
- Cancel option to close the form

### User Experience
- Loading states
- Success/error messages
- Confirmation dialogs for delete operations
- Real-time data refresh

## Technologies Used

### Backend
- Node.js
- Express.js
- JavaScript

### Frontend
- React 19
- Vite
- Modern CSS with gradients and animations
- Responsive design

## License

ISC

