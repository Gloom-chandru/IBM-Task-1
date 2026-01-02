const API_BASE_URL = 'http://localhost:3000/api/items'

export const getItems = async () => {
  const response = await fetch(API_BASE_URL)
  if (!response.ok) {
    throw new Error('Failed to fetch items')
  }
  return response.json()
}

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`)
  if (!response.ok) {
    throw new Error('Failed to fetch item')
  }
  return response.json()
}

export const createItem = async (itemData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(itemData),
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Failed to create item')
  }
  return response.json()
}

export const updateItem = async (id, itemData) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(itemData),
  })
  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Failed to update item')
  }
  return response.json()
}

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Failed to delete item')
  }
  return response.json()
}

