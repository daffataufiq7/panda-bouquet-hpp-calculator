import { formatRupiah } from '../utils/storage'

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <div className="rounded-xl bg-panda-light-pink border-2 border-dashed border-panda-pink p-8 text-center">
        <p className="text-gray-600">Masukkan bahan untuk melihat hasil perhitungan</p>
      </div>
    )
  }

  const { totalBahan, totalOperasional, hpp, jasa, hargaJual } = result

  return (
    <div className="space-y-4">
      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <p className="text-sm text-gray-600 mb-1">Total Bahan</p>
          <p className="text-2xl font-bold text-panda-dark">
            {formatRupiah(totalBahan)}
          </p>
        </div>

        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <p className="text-sm text-gray-600 mb-1">Total Operasional</p>
          <p className="text-2xl font-bold text-panda-dark">
            {formatRupiah(totalOperasional)}
          </p>
        </div>

        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <p className="text-sm text-gray-600 mb-1">HPP (Harga Pokok Produksi)</p>
          <p className="text-2xl font-bold text-panda-pink">
            {formatRupiah(hpp)}
          </p>
        </div>

        <div className="rounded-xl bg-white shadow-soft p-6 border border-panda-light-pink">
          <p className="text-sm text-gray-600 mb-1">Jasa/Profit (40%)</p>
          <p className="text-2xl font-bold text-panda-dark">
            {formatRupiah(jasa)}
          </p>
        </div>
      </div>

      {/* Main Result */}
      <div className="rounded-xl bg-gradient-to-br from-panda-pink to-panda-light-pink shadow-soft-lg p-8 border border-panda-pink">
        <p className="text-sm text-panda-dark font-semibold mb-2 uppercase">Harga Jual Final</p>
        <p className="text-5xl font-bold text-panda-dark">
          {formatRupiah(hargaJual)}
        </p>
        <p className="text-xs text-panda-dark mt-4 opacity-75">
          HPP × 1.4 (termasuk 40% jasa/profit)
        </p>
      </div>
    </div>
  )
}
