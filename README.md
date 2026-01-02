# CRUD REST API with React Frontend

A full-stack CRUD (Create, Read, Update, Delete) application with a Node.js/Express backend and a professional React frontend.

## Features

### Backend
- ✅ Create new items
- ✅ Read all items or a specific item by ID
- ✅ Update existing items
- ✅ Delete items
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled for frontend

### Frontend
- ✅ Modern React UI with Vite
- ✅ Professional table display for all items
- ✅ Create new items with form
- ✅ Edit existing items
- ✅ Delete items with confirmation
- ✅ Responsive design
- ✅ Real-time data updates

## Project Structure

```
ibm/
├── server.js                 # Main server file
├── routes/
│   └── items.js             # Item routes
├── controllers/
│   └── itemsController.js   # Item controller logic
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── ItemsTable.jsx
│   │   │   └── ItemForm.jsx
│   │   ├── services/        # API service
│   │   │   └── api.js
│   │   ├── App.jsx          # Main App component
│   │   └── main.jsx         # Entry point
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

The backend server will start on `http://localhost:3000`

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
http://localhost:3000/api/items
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Create a new item |
| PUT | `/api/items/:id` | Update an item |
| DELETE | `/api/items/:id` | Delete an item |

## Testing with Postman

### 1. Get All Items
- **Method**: `GET`
- **URL**: `http://localhost:3000/api/items`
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
      "name": "Item 1",
      "description": "This is item 1",
      "price": 10.99
    },
    ...
  ]
}
```

### 2. Get Item by ID
- **Method**: `GET`
- **URL**: `http://localhost:3000/api/items/1`
- **Headers**: None required
- **Body**: None

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Item 1",
    "description": "This is item 1",
    "price": 10.99
  }
}
```

### 3. Create New Item
- **Method**: `POST`
- **URL**: `http://localhost:3000/api/items`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "New Item",
  "description": "This is a new item",
  "price": 15.99
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "id": 4,
    "name": "New Item",
    "description": "This is a new item",
    "price": 15.99
  }
}
```

### 4. Update Item
- **Method**: `PUT`
- **URL**: `http://localhost:3000/api/items/1`
- **Headers**: 
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Updated Item",
  "description": "This item has been updated",
  "price": 25.99
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "id": 1,
    "name": "Updated Item",
    "description": "This item has been updated",
    "price": 25.99
  }
}
```

### 5. Delete Item
- **Method**: `DELETE`
- **URL**: `http://localhost:3000/api/items/1`
- **Headers**: None required
- **Body**: None

**Expected Response:**
```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": {
    "id": 1,
    "name": "Item 1",
    "description": "This is item 1",
    "price": 10.99
  }
}
```

## Postman Collection Setup

1. Open Postman
2. Create a new Collection named "CRUD API"
3. Add the following requests:

### Request 1: Get All Items
- Method: GET
- URL: `http://localhost:3000/api/items`

### Request 2: Get Item by ID
- Method: GET
- URL: `http://localhost:3000/api/items/1`

### Request 3: Create Item
- Method: POST
- URL: `http://localhost:3000/api/items`
- Headers: `Content-Type: application/json`
- Body: Select "raw" and "JSON", then paste:
```json
{
  "name": "Test Item",
  "description": "Testing POST request",
  "price": 99.99
}
```

### Request 4: Update Item
- Method: PUT
- URL: `http://localhost:3000/api/items/1`
- Headers: `Content-Type: application/json`
- Body: Select "raw" and "JSON", then paste:
```json
{
  "name": "Updated Test Item",
  "price": 199.99
}
```

### Request 5: Delete Item
- Method: DELETE
- URL: `http://localhost:3000/api/items/1`

## Error Responses

### 404 - Item Not Found
```json
{
  "success": false,
  "message": "Item not found"
}
```

### 400 - Bad Request (Missing Fields)
```json
{
  "success": false,
  "message": "Please provide name, description, and price"
}
```

## Frontend Features

### Items Table
- Displays all items in a professional table format
- Shows ID, Name, Description, and Price
- Edit and Delete buttons for each item
- Responsive design for mobile devices

### Create/Edit Form
- Clean form interface for creating new items
- Edit existing items by clicking the Edit button
- Form validation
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

