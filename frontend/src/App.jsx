import { useState, useEffect } from 'react'
import './App.css'
import ItemsTable from './components/ItemsTable'
import ItemForm from './components/ItemForm'
import { getItems, createItem, updateItem, deleteItem } from './services/api'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingItem, setEditingItem] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      setLoading(true)
      const response = await getItems()
      setItems(response.data)
    } catch (error) {
      console.error('Error fetching items:', error)
      alert('Failed to fetch items')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (itemData) => {
    try {
      await createItem(itemData)
      await fetchItems()
      setShowForm(false)
      alert('Item created successfully!')
    } catch (error) {
      console.error('Error creating item:', error)
      alert('Failed to create item')
    }
  }

  const handleUpdate = async (id, itemData) => {
    try {
      await updateItem(id, itemData)
      await fetchItems()
      setEditingItem(null)
      setShowForm(false)
      alert('Item updated successfully!')
    } catch (error) {
      console.error('Error updating item:', error)
      alert('Failed to update item')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id)
        await fetchItems()
        alert('Item deleted successfully!')
      } catch (error) {
        console.error('Error deleting item:', error)
        alert('Failed to delete item')
      }
    }
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setShowForm(true)
  }

  const handleCancel = () => {
    setEditingItem(null)
    setShowForm(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Items Management System</h1>
        <p>CRUD Operations with React & Express</p>
      </header>

      <main className="app-main">
        <div className="actions-bar">
          <button 
            className="btn btn-primary" 
            onClick={() => {
              setEditingItem(null)
              setShowForm(true)
            }}
          >
            + Add New Item
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={fetchItems}
            disabled={loading}
          >
            🔄 Refresh
          </button>
        </div>

        {showForm && (
          <ItemForm
            item={editingItem}
            onSubmit={editingItem ? (data) => handleUpdate(editingItem.id, data) : handleCreate}
            onCancel={handleCancel}
          />
        )}

        {loading ? (
          <div className="loading">Loading items...</div>
        ) : (
          <ItemsTable
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
}

export default App

