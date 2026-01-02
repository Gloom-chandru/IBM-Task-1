# CRUD REST API

A simple CRUD (Create, Read, Update, Delete) REST API built with Node.js and Express.

## Features

- ✅ Create new items
- ✅ Read all items or a specific item by ID
- ✅ Update existing items
- ✅ Delete items
- ✅ Input validation
- ✅ Error handling

## Project Structure

```
ibm/
├── server.js                 # Main server file
├── routes/
│   └── items.js             # Item routes
├── controllers/
│   └── itemsController.js   # Item controller logic
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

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

## Technologies Used

- Node.js
- Express.js
- JavaScript

## License

ISC

