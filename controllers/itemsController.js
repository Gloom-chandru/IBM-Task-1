// In-memory data store (in production, use a database)
let items = [
  { id: 1, name: 'Item 1', description: 'This is item 1', price: 10.99 },
  { id: 2, name: 'Item 2', description: 'This is item 2', price: 20.99 },
  { id: 3, name: 'Item 3', description: 'This is item 3', price: 30.99 }
];

let nextId = 4;

// GET all items
const getAllItems = (req, res) => {
  res.json({
    success: true,
    count: items.length,
    data: items
  });
};

// GET item by ID
const getItemById = (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: 'Item not found'
    });
  }

  res.json({
    success: true,
    data: item
  });
};

// POST create new item
const createItem = (req, res) => {
  const { name, description, price } = req.body;

  // Validation
  if (!name || !description || price === undefined) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, description, and price'
    });
  }

  const newItem = {
    id: nextId++,
    name,
    description,
    price: parseFloat(price)
  };

  items.push(newItem);

  res.status(201).json({
    success: true,
    message: 'Item created successfully',
    data: newItem
  });
};

// PUT update item
const updateItem = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, description, price } = req.body;

  const itemIndex = items.findIndex(item => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Item not found'
    });
  }

  // Update item (only update provided fields)
  if (name) items[itemIndex].name = name;
  if (description) items[itemIndex].description = description;
  if (price !== undefined) items[itemIndex].price = parseFloat(price);

  res.json({
    success: true,
    message: 'Item updated successfully',
    data: items[itemIndex]
  });
};

// DELETE item
const deleteItem = (req, res) => {
  const id = parseInt(req.params.id);
  const itemIndex = items.findIndex(item => item.id === id);

  if (itemIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Item not found'
    });
  }

  const deletedItem = items.splice(itemIndex, 1)[0];

  res.json({
    success: true,
    message: 'Item deleted successfully',
    data: deletedItem
  });
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};

