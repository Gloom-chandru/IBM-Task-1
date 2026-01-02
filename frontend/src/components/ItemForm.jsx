import { useState, useEffect } from 'react'
import './ItemForm.css'

function ItemForm({ item, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: ''
  })

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || '',
        description: item.description || '',
        price: item.price || ''
      })
    } else {
      setFormData({
        name: '',
        description: '',
        price: ''
      })
    }
  }, [item])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name || !formData.description || !formData.price) {
      alert('Please fill in all fields')
      return
    }

    onSubmit({
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price)
    })
  }

  return (
    <div className="form-container">
      <form className="item-form" onSubmit={handleSubmit}>
        <h2>{item ? 'Edit Item' : 'Create New Item'}</h2>
        
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter item name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Enter item description"
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
            placeholder="Enter price"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {item ? 'Update Item' : 'Create Item'}
          </button>
          <button type="button" className="btn btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default ItemForm

