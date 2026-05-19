import { useState, useEffect } from 'react'
import TemplateCard from '../components/TemplateCard'
import {
  getFromLocalStorage,
  saveToLocalStorage,
  storageKeys,
} from '../utils/storage'

export default function TemplatePage() {
  const [templates, setTemplates] = useState([])
  const [editingTemplate, setEditingTemplate] = useState(null)

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = () => {
    const savedTemplates = getFromLocalStorage(storageKeys.TEMPLATES, [])
    setTemplates(savedTemplates)
  }

  const handleDeleteTemplate = (id) => {
    if (confirm('Anda yakin ingin menghapus template ini?')) {
      const updated = templates.filter((t) => t.id !== id)
      setTemplates(updated)
      saveToLocalStorage(storageKeys.TEMPLATES, updated)
    }
  }

  const handleLoadTemplate = (template) => {
    // Save to current calculator data
    saveToLocalStorage('panda_calculator_data', {
      items: template.items,
      operationalCosts: template.operationalCosts,
    })
    alert('Template berhasil dimuat ke kalkulator!')
  }

  const handleEditTemplate = (template) => {
    setEditingTemplate(template)
  }

  const handleSaveEdit = () => {
    if (!editingTemplate) return

    const updated = templates.map((t) =>
      t.id === editingTemplate.id ? editingTemplate : t
    )
    setTemplates(updated)
    saveToLocalStorage(storageKeys.TEMPLATES, updated)
    setEditingTemplate(null)
    alert('Template berhasil diperbarui!')
  }

  return (
    <div className="space-y-8 fade-in">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-panda-dark mb-2">
          Template Buket
        </h1>
        <p className="text-gray-600">
          Simpan dan kelola template buket favorit Anda untuk efisiensi maksimal
        </p>
      </div>

      {templates.length === 0 ? (
        <div className="rounded-xl bg-panda-light-pink border-2 border-dashed border-panda-pink p-12 text-center">
          <p className="text-gray-600 mb-4">Belum ada template buket</p>
          <p className="text-sm text-gray-500">
            Buat template pertama Anda dari halaman Kalkulator HPP
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onDelete={handleDeleteTemplate}
              onLoad={handleLoadTemplate}
              onEdit={handleEditTemplate}
            />
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-soft-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-panda-dark mb-6">Edit Template</h3>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Template
                </label>
                <input
                  type="text"
                  value={editingTemplate.name}
                  onChange={(e) =>
                    setEditingTemplate({
                      ...editingTemplate,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-panda-light-pink rounded-lg focus:outline-none focus:ring-2 focus:ring-panda-pink"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bahan
                </label>
                <div className="space-y-3">
                  {editingTemplate.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        value={item.nama}
                        onChange={(e) => {
                          const updated = [...editingTemplate.items]
                          updated[idx].nama = e.target.value
                          setEditingTemplate({
                            ...editingTemplate,
                            items: updated,
                          })
                        }}
                        placeholder="Nama bahan"
                        className="flex-1 px-3 py-2 border border-panda-light-pink rounded-lg text-sm"
                      />
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => {
                          const updated = [...editingTemplate.items]
                          updated[idx].quantity = e.target.value
                          setEditingTemplate({
                            ...editingTemplate,
                            items: updated,
                          })
                        }}
                        placeholder="Qty"
                        className="w-20 px-3 py-2 border border-panda-light-pink rounded-lg text-sm"
                      />
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => {
                          const updated = [...editingTemplate.items]
                          updated[idx].price = e.target.value
                          setEditingTemplate({
                            ...editingTemplate,
                            items: updated,
                          })
                        }}
                        placeholder="Harga"
                        className="w-24 px-3 py-2 border border-panda-light-pink rounded-lg text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setEditingTemplate(null)}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-600 rounded-lg font-medium hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 px-4 py-2 bg-panda-pink hover:bg-panda-pink/80 text-white rounded-lg font-medium"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
