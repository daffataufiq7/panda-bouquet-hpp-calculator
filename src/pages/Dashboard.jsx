import { ArrowRight, BarChart3, Flower2, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getFromLocalStorage, storageKeys, formatRupiah } from '../utils/storage'

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    totalSimulasi: 0,
    totalTemplate: 0,
    rataRataHargaJual: 0,
  })

  useEffect(() => {
    const templates = getFromLocalStorage(storageKeys.TEMPLATES, [])
    const history = getFromLocalStorage(storageKeys.HISTORY, [])

    let totalHistory = history.length
    let averagePrice = 0

    if (history.length > 0) {
      averagePrice =
        history.reduce((sum, item) => sum + item.hargaJual, 0) /
        history.length
    }

    setStats({
      totalSimulasi: totalHistory,
      totalTemplate: templates.length,
      rataRataHargaJual: averagePrice,
    })
  }, [])

  return (
    <div className="space-y-8 fade-in">
      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden shadow-soft-lg">
        <div className="absolute inset-0 bg-gradient-to-r from-panda-pink to-panda-light-pink opacity-90"></div>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Ccircle cx=\"50\" cy=\"50\" r=\"40\" fill=\"none\" stroke=\"white\" stroke-width=\"1\" opacity=\"0.3\"/%3E%3Ccircle cx=\"50\" cy=\"50\" r=\"25\" fill=\"none\" stroke=\"white\" stroke-width=\"1\" opacity=\"0.2\"/%3E%3C/svg%3E')",
          }}
        ></div>

        <div className="relative px-8 py-12 md:py-16 text-center">
          <Flower2 className="w-12 h-12 text-white mx-auto mb-4 opacity-80" />
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Hitung Harga Buket Lebih Mudah dan Konsisten
          </h1>
          <p className="text-white text-opacity-90 text-lg">
            Kelola HPP buket Anda dengan sistem yang transparan dan profesional
          </p>
        </div>
      </div>

      {/* Greeting */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-panda-dark mb-1">
          Selamat Datang 👋
        </h2>
        <p className="text-gray-600">
          Panda Bouquet — Usaha Buket Rumahan yang Memulai Sejak 2024
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-panda-light-pink rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-panda-pink" />
            </div>
            <span className="text-xs bg-panda-light-pink text-panda-dark px-3 py-1 rounded-full font-semibold">
              Total
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Simulasi</p>
          <p className="text-3xl font-bold text-panda-dark">
            {stats.totalSimulasi}
          </p>
        </div>

        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-panda-light-pink rounded-lg flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-panda-pink" />
            </div>
            <span className="text-xs bg-panda-light-pink text-panda-dark px-3 py-1 rounded-full font-semibold">
              Template
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Template</p>
          <p className="text-3xl font-bold text-panda-dark">
            {stats.totalTemplate}
          </p>
        </div>

        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-panda-light-pink rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-panda-pink" />
            </div>
            <span className="text-xs bg-panda-light-pink text-panda-dark px-3 py-1 rounded-full font-semibold">
              Rata-rata
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Rata-rata Harga Jual</p>
          <p className="text-2xl md:text-3xl font-bold text-panda-pink">
            {formatRupiah(stats.rataRataHargaJual)}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-panda-dark mb-4">Akses Cepat</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate?.('calculator')}
            className="rounded-xl bg-gradient-to-r from-panda-pink to-panda-light-pink shadow-soft p-6 hover:shadow-soft-lg transition-all flex items-center justify-between group"
          >
            <div className="text-left">
              <h4 className="text-lg font-bold text-white mb-1">Hitung HPP</h4>
              <p className="text-white text-opacity-90 text-sm">
                Mulai kalkulasi buket baru
              </p>
            </div>
            <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate?.('templates')}
            className="rounded-xl bg-white shadow-soft p-6 hover:shadow-soft-lg transition-all border border-panda-light-pink flex items-center justify-between group"
          >
            <div className="text-left">
              <h4 className="text-lg font-bold text-panda-dark mb-1">
                Lihat Template
              </h4>
              <p className="text-gray-600 text-sm">
                Gunakan template buket favorit
              </p>
            </div>
            <ArrowRight className="w-6 h-6 text-panda-pink group-hover:translate-x-2 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate?.('history')}
            className="rounded-xl bg-white shadow-soft p-6 hover:shadow-soft-lg transition-all border border-panda-light-pink flex items-center justify-between group"
          >
            <div className="text-left">
              <h4 className="text-lg font-bold text-panda-dark mb-1">
                Riwayat
              </h4>
              <p className="text-gray-600 text-sm">
                Lihat semua perhitungan Anda
              </p>
            </div>
            <ArrowRight className="w-6 h-6 text-panda-pink group-hover:translate-x-2 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate?.('about')}
            className="rounded-xl bg-white shadow-soft p-6 hover:shadow-soft-lg transition-all border border-panda-light-pink flex items-center justify-between group"
          >
            <div className="text-left">
              <h4 className="text-lg font-bold text-panda-dark mb-1">
                Tentang Kami
              </h4>
              <p className="text-gray-600 text-sm">
                Kenali Panda Bouquet lebih dekat
              </p>
            </div>
            <ArrowRight className="w-6 h-6 text-panda-pink group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>

      {/* Info Box */}
      <div className="rounded-xl bg-panda-light-pink border-2 border-panda-pink p-6">
        <h4 className="font-bold text-panda-dark mb-2">💡 Tips Penggunaan</h4>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✓ Masukkan semua bahan yang digunakan dalam membuat buket</li>
          <li>✓ Hitung biaya operasional dengan detail untuk HPP yang akurat</li>
          <li>✓ Simpan template untuk mempercepat perhitungan di masa depan</li>
          <li>✓ Pantau riwayat perhitungan untuk analisis harga jual</li>
        </ul>
      </div>
    </div>
  )
}
