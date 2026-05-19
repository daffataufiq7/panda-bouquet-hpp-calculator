import { Trash2, Search } from 'lucide-react'
import { useState, useMemo } from 'react'
import { formatRupiah, formatDate } from '../utils/storage'

export default function HistoryTable({ history, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredHistory = useMemo(() => {
    return history.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [history, searchTerm])

  if (history.length === 0) {
    return (
      <div className="rounded-xl bg-panda-light-pink border-2 border-dashed border-panda-pink p-12 text-center">
        <p className="text-gray-600">Belum ada riwayat perhitungan</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Cari riwayat berdasarkan nama buket..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-panda-light-pink focus:outline-none focus:ring-2 focus:ring-panda-pink"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl shadow-soft">
        <table className="w-full">
          <thead className="bg-panda-light-pink border-b border-panda-pink">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-panda-dark">
                Tanggal
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-panda-dark">
                Nama Buket
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-panda-dark">
                HPP
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-panda-dark">
                Harga Jual
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-panda-dark">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-panda-light-pink">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-panda-cream transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {formatDate(item.date)}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-panda-dark">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-600">
                    {formatRupiah(item.hpp)}
                  </td>
                  <td className="px-6 py-4 text-sm text-right font-semibold text-panda-pink">
                    {formatRupiah(item.hargaJual)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onDelete(item.id)}
                      className="inline-flex items-center justify-center p-2 hover:bg-red-50 rounded-lg transition-colors text-red-500"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                  Tidak ada data yang cocok dengan pencarian Anda
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-gray-500 text-center">
        Menampilkan {filteredHistory.length} dari {history.length} riwayat
      </p>
    </div>
  )
}
