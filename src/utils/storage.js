// Format number to Indonesian Rupiah
export const formatRupiah = (amount) => {
  if (typeof amount !== 'number') return 'Rp 0'

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Local Storage utilities
export const storageKeys = {
  TEMPLATES: 'panda_hpp_templates',
  HISTORY: 'panda_hpp_history',
  CALCULATIONS: 'panda_hpp_calculations',
}

export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (error) {
    console.error('Error saving to localStorage:', error)
    return false
  }
}

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return defaultValue
  }
}

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key)
    return true
  } catch (error) {
    console.error('Error removing from localStorage:', error)
    return false
  }
}

// Calculator utilities
export const calculateSubtotal = (quantity, price) => {
  const qty = parseFloat(quantity) || 0
  const prc = parseFloat(price) || 0
  return qty * prc
}

export const calculateTotalBahan = (items) => {
  return items.reduce((total, item) => {
    const subtotal = calculateSubtotal(item.quantity, item.price)
    return total + subtotal
  }, 0)
}

export const calculateHPP = (totalBahan, totalOperasional) => {
  return totalBahan + totalOperasional
}

export const calculateHargaJual = (hpp) => {
  return hpp * 1.4
}

export const calculateJasa = (hpp) => {
  return hpp * 0.4
}

// Validation utilities
export const validateBahan = (bahan) => {
  if (!bahan.nama || bahan.nama.trim() === '') {
    return 'Nama bahan tidak boleh kosong'
  }
  if (!bahan.quantity || parseFloat(bahan.quantity) <= 0) {
    return 'Quantity harus lebih dari 0'
  }
  if (!bahan.price || parseFloat(bahan.price) < 0) {
    return 'Harga tidak boleh negatif'
  }
  return null
}

// Date formatting
export const formatDate = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const getCurrentDate = () => {
  return new Date().toISOString()
}
