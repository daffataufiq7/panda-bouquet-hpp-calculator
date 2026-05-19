import { Instagram, Music, MessageCircle, Heart, Flower2 } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="text-center">
        <Flower2 className="w-16 h-16 text-panda-pink mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-panda-dark mb-4">
          Panda Bouquet
        </h1>
        <p className="text-xl text-gray-600">
          Usaha Buket Rumahan yang Memulai Sejak 2024
        </p>
      </div>

      {/* About Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-xl bg-white shadow-soft p-8 border border-panda-light-pink">
          <h2 className="text-2xl font-bold text-panda-dark mb-4">Tentang Kami</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Panda Bouquet adalah usaha buket rumahan yang berdiri sejak 2024.
            Kami berkomitmen untuk menciptakan buket yang indah dan berkualitas
            untuk setiap momen spesial Anda.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dengan fokus pada detail dan desain modern, kami menyediakan berbagai
            jenis buket untuk kebutuhan Anda:
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-3">
              <span className="text-panda-pink text-lg">🎓</span>
              <span>Buket Wisuda</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-panda-pink text-lg">🍫</span>
              <span>Snack Bouquet</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-panda-pink text-lg">💰</span>
              <span>Money Bouquet</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-panda-pink text-lg">✨</span>
              <span>Custom Bouquet</span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-panda-pink to-panda-light-pink shadow-soft p-8 border border-panda-pink">
          <h2 className="text-2xl font-bold text-white mb-4">
            Mengapa Memilih Kami?
          </h2>
          <div className="space-y-4 text-white">
            <div className="flex gap-3">
              <Heart className="w-5 h-5 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Dibuat dengan Penuh Cinta</h3>
                <p className="text-white text-opacity-90 text-sm">
                  Setiap buket dibuat dengan perhatian dan care khusus
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Flower2 className="w-5 h-5 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Desain Modern</h3>
                <p className="text-white text-opacity-90 text-sm">
                  Desain aesthetic dan trendy untuk setiap kesempatan
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">💐</span>
              <div>
                <h3 className="font-semibold mb-1">Bahan Berkualitas</h3>
                <p className="text-white text-opacity-90 text-sm">
                  Menggunakan bahan berkualitas premium terbaik
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HPP Calculator Info */}
      <div className="rounded-xl bg-panda-light-pink border-2 border-panda-pink p-8">
        <h2 className="text-2xl font-bold text-panda-dark mb-4">
          📊 Panda Bouquet HPP Calculator
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Tools ini dirancang khusus untuk membantu Panda Bouquet dalam
          menghitung Harga Pokok Produksi (HPP) buket secara akurat dan
          konsisten.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="flex gap-2">
            <span className="text-panda-pink font-bold">✓</span>
            <span>Hitung HPP otomatis berdasarkan bahan dan biaya operasional</span>
          </div>
          <div className="flex gap-2">
            <span className="text-panda-pink font-bold">✓</span>
            <span>Simpan template untuk efisiensi maksimal</span>
          </div>
          <div className="flex gap-2">
            <span className="text-panda-pink font-bold">✓</span>
            <span>Pantau riwayat perhitungan untuk analisis harga</span>
          </div>
          <div className="flex gap-2">
            <span className="text-panda-pink font-bold">✓</span>
            <span>Export hasil ke PDF untuk dokumentasi</span>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div>
        <h2 className="text-2xl font-bold text-panda-dark mb-6 text-center">
          Hubungi Kami
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink hover:shadow-soft-lg transition-all flex flex-col items-center justify-center gap-3 group"
          >
            <Instagram className="w-8 h-8 text-panda-pink group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-panda-dark">Instagram</p>
            <p className="text-xs text-gray-500">@pandabouquet</p>
            <span className="text-xs text-panda-pink font-medium">Kunjungi</span>
          </a>

          {/* TikTok */}
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink hover:shadow-soft-lg transition-all flex flex-col items-center justify-center gap-3 group"
          >
            <Music className="w-8 h-8 text-panda-pink group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-panda-dark">TikTok</p>
            <p className="text-xs text-gray-500">@pandabouquet</p>
            <span className="text-xs text-panda-pink font-medium">Kunjungi</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/62"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink hover:shadow-soft-lg transition-all flex flex-col items-center justify-center gap-3 group"
          >
            <MessageCircle className="w-8 h-8 text-panda-pink group-hover:scale-110 transition-transform" />
            <p className="font-semibold text-panda-dark">WhatsApp</p>
            <p className="text-xs text-gray-500">Chat dengan kami</p>
            <span className="text-xs text-panda-pink font-medium">Hubungi</span>
          </a>
        </div>
      </div>

      {/* Footer Info */}
      <div className="rounded-xl bg-white shadow-soft p-8 border border-panda-light-pink text-center">
        <p className="text-gray-600 mb-2">
          © 2024 Panda Bouquet. All rights reserved.
        </p>
        <p className="text-sm text-gray-500">
          Usaha Buket Rumahan • Dibuat dengan ❤️ di Indonesia
        </p>
        <p className="text-xs text-gray-500 mt-4">
          HPP Calculator v1.0 • Dirancang untuk efisiensi bisnis Anda
        </p>
      </div>
    </div>
  )
}
