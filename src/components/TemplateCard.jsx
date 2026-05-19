import { Trash2, Download } from 'lucide-react'
import { formatRupiah } from '../utils/storage'

export default function TemplateCard({ template, onDelete, onLoad, onEdit }) {
  return (
    <div className="rounded-xl bg-white shadow-soft border border-panda-light-pink overflow-hidden hover:shadow-soft-lg transition-all p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg text-panda-dark">{template.name}</h3>
          <p className="text-xs text-gray-500">
            {template.items.length} bahan
          </p>
        </div>
        <button
          onClick={() => onDelete(template.id)}
          className="p-2 hover:bg-panda-light-pink rounded-lg transition-colors text-red-500"
          title="Hapus template"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Pricing */}
      <div className="mb-4 space-y-2 pb-4 border-b border-panda-light-pink">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">HPP:</span>
          <span className="font-semibold text-panda-dark">
            {formatRupiah(template.hpp)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Harga Jual:</span>
          <span className="font-bold text-panda-pink">
            {formatRupiah(template.hargaJual)}
          </span>
        </div>
      </div>

      {/* Items Preview */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2 font-semibold">Bahan:</p>
        <div className="space-y-1">
          {template.items.slice(0, 3).map((item, idx) => (
            <p key={idx} className="text-xs text-gray-600">
              • {item.nama} ({item.quantity} x {formatRupiah(item.price)})
            </p>
          ))}
          {template.items.length > 3 && (
            <p className="text-xs text-gray-500 italic">
              +{template.items.length - 3} bahan lainnya
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onLoad(template)}
          className="flex-1 bg-panda-pink hover:bg-panda-pink/80 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Gunakan Template
        </button>
        <button
          onClick={() => onEdit(template)}
          className="flex-1 border-2 border-panda-pink text-panda-pink hover:bg-panda-light-pink font-medium py-2 rounded-lg transition-colors"
        >
          Edit
        </button>
      </div>
    </div>
  )
}
