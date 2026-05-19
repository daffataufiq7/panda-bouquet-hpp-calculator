# 📊 HPP Calculation System Documentation

Dokumentasi detail sistem kalkulasi HPP (Harga Pokok Produksi) di Panda Bouquet HPP Calculator.

---

## 📐 Rumus Dasar

### 1. Subtotal Bahan

```
Subtotal = Quantity × Harga Satuan
```

**Contoh**:
- Mawar Merah: 5 × Rp 5,000 = Rp 25,000
- Baby's Breath: 10 × Rp 2,000 = Rp 20,000

### 2. Total Bahan

```
Total Bahan = ∑ (Semua Subtotal Bahan)
```

**Contoh**:
- Mawar: Rp 25,000
- Baby's Breath: Rp 20,000
- Eucalyptus: Rp 9,000
- **Total: Rp 54,000**

### 3. Total Operasional

```
Total Operasional = Packing + Lem + Listrik + Transport + Lainnya
```

**Contoh**:
- Packing: Rp 10,000
- Lem: Rp 3,000
- Listrik: Rp 2,000
- Transport: Rp 0
- Lainnya: Rp 0
- **Total: Rp 15,000**

### 4. HPP (Harga Pokok Produksi)

```
HPP = Total Bahan + Total Operasional
```

**Contoh**:
```
HPP = Rp 54,000 + Rp 15,000 = Rp 69,000
```

### 5. Jasa/Profit (40%)

```
Jasa = HPP × 0.4
Jasa = HPP × 40%
```

**Contoh**:
```
Jasa = Rp 69,000 × 0.4 = Rp 27,600
```

### 6. Harga Jual Final

```
Harga Jual = HPP + Jasa
Harga Jual = HPP × 1.4
```

**Contoh**:
```
Harga Jual = Rp 69,000 + Rp 27,600 = Rp 96,600
atau
Harga Jual = Rp 69,000 × 1.4 = Rp 96,600
```

---

## 💡 Penjelasan Setiap Komponen

### Total Bahan

**Apa**: Jumlah dari semua bahan baku yang digunakan membuat buket.

**Termasuk**:
- Bunga (mawar, lili, dll)
- Daun (eucalyptus, ruscus, dll)
- Kelopak
- Filler (baby's breath, asparagus, dll)
- Warna water
- Florist foam/oasis
- Semua bahan baku

**Tidak Termasuk**:
- Biaya packing (termasuk di operasional)
- Gaji/upah (tidak applicable untuk usaha rumahan)

### Biaya Operasional

**Packing**: Biaya kemasan dan aksesoris packing
- Kardus/kotak
- Tissue
- Pita
- Sticker label
- Buble wrap
- Foam padding

**Lem**: Biaya adhesive dan tape
- Hot glue sticks
- Floral tape
- Bintang lem
- Staples

**Listrik**: Biaya listrik rumah
- Kulkas untuk menyimpan bunga
- AC/pendingin ruangan
- Lampu
- Perkiraan: Rp 1,000 - Rp 5,000 per buket

**Transport**: Biaya pengiriman dan transportasi
- Bensin/solar kendaraan
- Ongkir ke kurir
- Parkir
- Perkiraan: Rp 0 - Rp 10,000 per buket

**Lainnya**: Biaya tambahan lainnya
- Perawatan alat
- Dekorasi toko
- Asuransi
- Miscellaneous

### HPP (Harga Pokok Produksi)

**Definisi**: Total semua biaya yang digunakan untuk memproduksi 1 buket.

**Gunanya**:
- Mengetahui biaya minimum untuk tidak rugi
- Menentukan harga jual yang kompetitif
- Analisa profitabilitas
- Planning budget

### Jasa/Profit 40%

**Definisi**: Keuntungan yang diterima per buket.

**Alasan 40%**:
- Standard markup industri florist
- Mencakup: effort, skill, packaging quality
- Kompetitif dengan harga pasar
- Sustainable untuk bisnis

**Breakdown**:
```
Harga Jual = HPP × 1.4
           = HPP × (1 + 0.4)
           = HPP + (HPP × 0.4)
           = HPP + Jasa

Persentase Jasa = Jasa / Harga Jual × 100%
                = (HPP × 0.4) / (HPP × 1.4) × 100%
                = 0.4 / 1.4 × 100%
                = 28.57%
```

---

## 📝 Workflow Kalkulasi Lengkap

### Step 1: Input Bahan

| Bahan | Qty | Harga | Subtotal |
|-------|-----|-------|----------|
| Mawar Merah | 5 | 5,000 | 25,000 |
| Baby's Breath | 10 | 2,000 | 20,000 |
| Eucalyptus | 3 | 3,000 | 9,000 |
| **Total** | | | **54,000** |

### Step 2: Input Operasional

| Item | Cost |
|------|------|
| Packing | 10,000 |
| Lem | 3,000 |
| Listrik | 2,000 |
| Transport | 0 |
| Lainnya | 0 |
| **Total** | **15,000** |

### Step 3: Kalkulasi

```
HPP = 54,000 + 15,000 = 69,000
Jasa = 69,000 × 0.4 = 27,600
Harga Jual = 69,000 × 1.4 = 96,600
```

### Step 4: Hasil Akhir

```
┌─────────────────────────────────────┐
│ Total Bahan      : Rp 54,000        │
│ Total Operasional: Rp 15,000        │
│ HPP              : Rp 69,000        │
│ Jasa (40%)       : Rp 27,600        │
├─────────────────────────────────────┤
│ HARGA JUAL FINAL : Rp 96,600        │
└─────────────────────────────────────┘
```

---

## 🎯 Use Cases

### Case 1: Buket Wisuda Standar

**Bahan**:
- Mawar: 5 × Rp 5,000 = Rp 25,000
- Lili: 3 × Rp 7,000 = Rp 21,000
- Baby's Breath: 10 × Rp 2,000 = Rp 20,000
- Eucalyptus: 5 × Rp 2,500 = Rp 12,500
- Total Bahan: **Rp 78,500**

**Operasional**:
- Packing: Rp 15,000
- Lem: Rp 3,000
- Listrik: Rp 2,000
- Total Operasional: **Rp 20,000**

**Hasil**:
- HPP: Rp 98,500
- Jasa: Rp 39,400
- **Harga Jual: Rp 137,900**

---

### Case 2: Snack Bouquet

**Bahan**:
- Box + linings: Rp 10,000
- Snacks (chocolate, candy): Rp 40,000
- Decorative elements: Rp 10,000
- Total Bahan: **Rp 60,000**

**Operasional**:
- Packing: Rp 8,000
- Lem: Rp 2,000
- Total Operasional: **Rp 10,000**

**Hasil**:
- HPP: Rp 70,000
- Jasa: Rp 28,000
- **Harga Jual: Rp 98,000**

---

### Case 3: Money Bouquet

**Bahan**:
- Holder/frame: Rp 20,000
- Uang pecahan: Rp 100,000
- Decorative flowers: Rp 15,000
- Wrapping: Rp 10,000
- Total Bahan: **Rp 145,000**

**Operasional**:
- Packing: Rp 20,000
- Lem/assembly: Rp 5,000
- Total Operasional: **Rp 25,000**

**Hasil**:
- HPP: Rp 170,000
- Jasa: Rp 68,000
- **Harga Jual: Rp 238,000**

---

## 📊 Analisa & Insight

### Profit Margin Analysis

```
Profit Margin = (Harga Jual - HPP) / Harga Jual × 100%
              = Jasa / Harga Jual × 100%
              = (HPP × 0.4) / (HPP × 1.4) × 100%
              = 28.57%
```

Artinya dari setiap penjualan, 28.57% adalah profit murni.

### Break Even Analysis

```
Jumlah buket yang harus terjual untuk menutup biaya tetap:
Break Even = Biaya Tetap / Profit per Buket
```

Contoh: Jika biaya tetap per bulan Rp 2,000,000 dan profit per buket Rp 30,000:
```
Break Even = 2,000,000 / 30,000 = 67 buket per bulan
```

### Sensitivity Analysis

Jika ingin mengubah jasa/profit ke 50%:

```
Harga Jual = HPP × 1.5

Untuk HPP Rp 100,000:
- 40% profit: Rp 140,000
- 50% profit: Rp 150,000
```

---

## 🔧 Customization

### Mengubah Jasa/Profit

Edit di `src/pages/CalculatorPage.jsx`:

```javascript
// Current: 40% profit
const hargaJual = calculateHargaJual(hpp) // hpp * 1.4

// Change to 50%:
const hargaJual = hpp * 1.5

// Or 30%:
const hargaJual = hpp * 1.3
```

### Menambah Kategori Operasional

Edit di `src/components/CalculatorForm.jsx`:

```javascript
// Add new field:
{ key: 'packaging_material', label: 'Packaging Material' }
```

---

## 📋 Checklist Input Bahan

Untuk memastikan HPP akurat, checklist ini:

### Bunga & Daun
- [ ] Semua jenis bunga
- [ ] Semua jenis daun/filler
- [ ] Kelopak tambahan
- [ ] Moss/filler lokal

### Support Materials
- [ ] Florist foam/oasis
- [ ] Floral wire
- [ ] Tape
- [ ] Putty/masa lem

### Packaging
- [ ] Box/kotak
- [ ] Tissue wrapping
- [ ] Decoration materials
- [ ] Label/sticker

### Optional
- [ ] Greeting card
- [ ] Ribbon
- [ ] Accessory

---

## 💼 Business Tips

### Markup Strategy

**Competitive Analysis**:
1. Survey harga kompetitor
2. Adjust jasa percentage sesuai:
   - Market positioning
   - Target market
   - Skill level

**Pricing Psychology**:
- Round up: Rp 96,600 → Rp 97,000 atau Rp 99,000
- Premium pricing: Rp 96,600 → Rp 110,000
- Value pricing: Sesuaikan dengan perceived value

### Cost Control

**Reduce HPP**:
- Negotiate dengan supplier
- Bulk buying
- Seasonal materials
- Reduce waste

**Increase Efficiency**:
- Template untuk quick calculation
- Batch preparation
- Streamline packing

---

## 🐛 Troubleshooting

### Harga Jual Terlalu Tinggi

**Penyebab**:
- Bahan terlalu banyak/mahal
- Biaya operasional tinggi
- Over-profit markup

**Solusi**:
- Review komposisi bahan
- Optimize biaya operasional
- Adjust markup %

### Harga Jual Terlalu Rendah

**Penyebab**:
- Input bahan tidak lengkap
- Lupa operasional cost
- Profit margin terlalu kecil

**Solusi**:
- Verify semua bahan ter-input
- Include semua operasional
- Increase markup jika perlu

---

## 📚 References

### Standard Markup Industri
- Retail: 40-60%
- Florist: 35-45%
- Premium florist: 50-100%

### Cost Components Benchmark
- Bahan: 40-60% dari HPP
- Operasional: 20-40% dari HPP

---

## 🔐 Accuracy Notes

### Pembulatan

Sistem menggunakan pembulatan default JavaScript:
- Rp 96,666.67 → Rp 96,667 atau Rp 96,666 (tergantung format)

### Validasi

Sistem melakukan validasi:
- ✅ Quantity harus > 0
- ✅ Harga tidak boleh negatif
- ✅ Nama bahan tidak boleh kosong

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Ready for production ✅
