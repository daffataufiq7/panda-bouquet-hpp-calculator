import { useState, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import HistoryTable from '../components/HistoryTable'
import { getFromLocalStorage, saveToLocalStorage, storageKeys } from '../utils/storage'

export default function HistoryPage() {
  const [history, setHistory] = useState([])

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    const savedHistory = getFromLocalStorage(storageKeys.HISTORY, [])
    // Sort by date descending (newest first)
    const sorted = [...savedHistory].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )
    setHistory(sorted)
  }

  const handleDeleteHistory = (id) => {
    const updated = history.filter((item) => item.id !== id)
    setHistory(updated)
    saveToLocalStorage(storageKeys.HISTORY, updated)
  }

  const handleClearAll = () => {
    if (
      confirm(
        'Anda yakin ingin menghapus SEMUA riwayat? Tindakan ini tidak bisa dibatalkan.'
      )
    ) {
      setHistory([])
      saveToLocalStorage(storageKeys.HISTORY, [])
    }
  }

  return (
    <div className="space-y-8 fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-panda-dark mb-2">
            Riwayat Perhitungan
          </h1>
          <p className="text-gray-600">
            Pantau semua perhitungan HPP buket Anda
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-red-300 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Hapus Semua
          </button>
        )}
      </div>

      <HistoryTable history={history} onDelete={handleDeleteHistory} />

      {/* Stats */}
      {history.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
            <p className="text-sm text-gray-600 mb-1">Total Riwayat</p>
            <p className="text-3xl font-bold text-panda-dark">{history.length}</p>
          </div>

          <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
            <p className="text-sm text-gray-600 mb-1">Perhitungan Terbaru</p>
            <p className="text-sm text-panda-dark font-semibold">
              {history[0]?.name || '-'}
            </p>
          </div>

          <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
            <p className="text-sm text-gray-600 mb-1">Rata-rata Harga Jual</p>
            <p className="text-2xl font-bold text-panda-pink">
              {history.length > 0
                ? `Rp ${parseInt(
                    history.reduce((sum, item) => sum + item.hargaJual, 0) /
                      history.length
                  ).toLocaleString('id-ID')}`
                : 'Rp 0'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
