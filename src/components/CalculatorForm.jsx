import { Trash2, Plus, Copy, Download, Save } from 'lucide-react'
import { useState } from 'react'
import { validateBahan, formatRupiah, calculateSubtotal, calculateTotalBahan } from '../utils/storage'

export default function CalculatorForm({
  items,
  operationalCosts,
  onItemsChange,
  onOperationalChange,
  onSaveTemplate,
  onSaveHistory,
  onExportPDF,
  result
}) {
  const [errors, setErrors] = useState({})
  const [templateName, setTemplateName] = useState('')
  const [historyName, setHistoryName] = useState('')
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [showHistoryModal, setShowHistoryModal] = useState(false)

  const addItem = () => {
    const newItem = { id: Date.now(), nama: '', quantity: '', price: '' }
    onItemsChange([...items, newItem])
    setErrors({})
  }

  const removeItem = (id) => {
    onItemsChange(items.filter((item) => item.id !== id))
    setErrors((prev) => {
      const newErrors = { ...prev }
      delete newErrors[id]
      return newErrors
    })
  }

  const updateItem = (id, field, value) => {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, [field]: value } : item
    )
    onItemsChange(updatedItems)

    // Clear error for this field
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[id]
        return newErrors
      })
    }
  }

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      alert('Nama template tidak boleh kosong')
      return
    }

    // Validate all items
    let hasErrors = false
    const newErrors = {}
    items.forEach((item) => {
      const error = validateBahan(item)
      if (error) {
        newErrors[item.id] = error
        hasErrors = true
      }
    })

    if (hasErrors) {
      setErrors(newErrors)
      alert('Mohon perbaiki error di bahan terlebih dahulu')
      return
    }

    onSaveTemplate(templateName, items, operationalCosts)
    setTemplateName('')
    setShowTemplateModal(false)
    alert('Template berhasil disimpan!')
  }

  const handleSaveHistory = () => {
    if (!historyName.trim()) {
      alert('Nama buket tidak boleh kosong')
      return
    }

    // Validate all items
    let hasErrors = false
    const newErrors = {}
    items.forEach((item) => {
      const error = validateBahan(item)
      if (error) {
        newErrors[item.id] = error
        hasErrors = true
      }
    })

    if (hasErrors) {
      setErrors(newErrors)
      alert('Mohon perbaiki error di bahan terlebih dahulu')
      return
    }

    onSaveHistory(historyName, result)
    setHistoryName('')
    setShowHistoryModal(false)
    alert('Riwayat perhitungan berhasil disimpan!')
  }

  const handleCopyResult = () => {
    if (!result) return
    const text = `Panda Bouquet HPP Calculator\n\nTotal Bahan: ${formatRupiah(result.totalBahan)}\nTotal Operasional: ${formatRupiah(result.totalOperasional)}\nHPP: ${formatRupiah(result.hpp)}\nJasa (40%): ${formatRupiah(result.jasa)}\nHarga Jual Final: ${formatRupiah(result.hargaJual)}`
    navigator.clipboard.writeText(text)
    alert('Hasil perhitungan berhasil disalin!')
  }

  const handleReset = () => {
    if (confirm('Anda yakin ingin menghapus semua data? Tindakan ini tidak bisa dibatalkan.')) {
      onItemsChange([])
      onOperationalChange({
        packing: '',
        lem: '',
        listrik: '',
        transport: '',
        lainnya: '',
      })
      setErrors({})
    }
  }

  const totalOperasional =
    (parseFloat(operationalCosts.packing) || 0) +
    (parseFloat(operationalCosts.lem) || 0) +
    (parseFloat(operationalCosts.listrik) || 0) +
    (parseFloat(operationalCosts.transport) || 0) +
    (parseFloat(operationalCosts.lainnya) || 0)

  return (
    <div className="space-y-6">
      {/* Bahan Section */}
      <div className="rounded-xl bg-white shadow-soft p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-panda-dark">Daftar Bahan</h2>
          <button
            onClick={addItem}
            className="flex items-center gap-2 bg-panda-pink hover:bg-panda-pink/80 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Bahan
          </button>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Belum ada bahan. Klik "Tambah Bahan" untuk memulai.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-panda-light-pink border-b-2 border-panda-pink">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-panda-dark">Nama Bahan</th>
                  <th className="px-4 py-3 text-center font-semibold text-panda-dark">Qty</th>
                  <th className="px-4 py-3 text-right font-semibold text-panda-dark">Harga Satuan</th>
                  <th className="px-4 py-3 text-right font-semibold text-panda-dark">Subtotal</th>
                  <th className="px-4 py-3 text-center font-semibold text-panda-dark">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-panda-light-pink">
                {items.map((item) => {
                  const subtotal = calculateSubtotal(item.quantity, item.price)
                  const error = errors[item.id]

                  return (
                    <tr key={item.id} className={`hover:bg-panda-cream transition-colors ${error ? 'bg-red-50' : ''}`}>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          value={item.nama}
                          onChange={(e) => updateItem(item.id, 'nama', e.target.value)}
                          placeholder="e.g. Mawar Merah"
                          className="w-full px-3 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                          placeholder="0"
                          min="0"
                          step="0.1"
                          className="w-full px-3 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink text-center"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          value={item.price}
                          onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                          placeholder="0"
                          min="0"
                          className="w-full px-3 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink text-right"
                        />
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-panda-dark">
                        {formatRupiah(subtotal)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="inline-flex items-center justify-center p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {errors.general && (
          <p className="text-red-500 text-sm mt-4">{errors.general}</p>
        )}
      </div>

      {/* Operational Costs Section */}
      <div className="rounded-xl bg-white shadow-soft p-6">
        <h2 className="text-xl font-bold text-panda-dark mb-6">Biaya Operasional</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {[
            { key: 'packing', label: 'Packing (kardus, tissue, dll)' },
            { key: 'lem', label: 'Lem & Aksesoris' },
            { key: 'listrik', label: 'Listrik (kulkas, AC)' },
            { key: 'transport', label: 'Transport & Pengiriman' },
            { key: 'lainnya', label: 'Biaya Lainnya' },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
              </label>
              <input
                type="number"
                value={operationalCosts[key]}
                onChange={(e) =>
                  onOperationalChange({
                    ...operationalCosts,
                    [key]: e.target.value,
                  })
                }
                placeholder="0"
                min="0"
                className="w-full px-3 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink"
              />
            </div>
          ))}
        </div>

        <div className="bg-panda-light-pink rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Total Biaya Operasional</p>
          <p className="text-2xl font-bold text-panda-dark">
            {formatRupiah(totalOperasional)}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={handleReset}
          className="px-4 py-3 border-2 border-red-300 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
        >
          Reset Semua
        </button>
        <button
          onClick={handleCopyResult}
          disabled={!result}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-panda-cream hover:bg-panda-light-pink border-2 border-panda-pink text-panda-dark rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          <Copy className="w-4 h-4" />
          Salin Hasil
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => setShowTemplateModal(true)}
          disabled={items.length === 0}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          Simpan Template
        </button>

        <button
          onClick={() => setShowHistoryModal(true)}
          disabled={!result}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          Simpan Riwayat
        </button>

        <button
          onClick={onExportPDF}
          disabled={!result}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      {/* Template Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-soft-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-panda-dark mb-4">Simpan Template</h3>
            <input
              type="text"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="e.g. Buket Mawar Putih"
              className="w-full px-4 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink mb-4"
              onKeyPress={(e) => e.key === 'Enter' && handleSaveTemplate()}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowTemplateModal(false)}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={handleSaveTemplate}
                className="flex-1 px-4 py-2 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-soft-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-panda-dark mb-4">Simpan Riwayat</h3>
            <input
              type="text"
              value={historyName}
              onChange={(e) => setHistoryName(e.target.value)}
              placeholder="e.g. Buket Wisuda Tika"
              className="w-full px-4 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink mb-4"
              onKeyPress={(e) => e.key === 'Enter' && handleSaveHistory()}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={handleSaveHistory}
                className="flex-1 px-4 py-2 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
