# 🚀 Quick Start Guide - Panda Bouquet HPP Calculator

Panduan cepat untuk memulai menggunakan Panda Bouquet HPP Calculator.

## 📥 Installation

### Requirements
- Node.js 16+ ([Download](https://nodejs.org/))
- npm, yarn, atau pnpm

### Setup (5 menit)

```bash
# 1. Clone atau download project
git clone https://github.com/USERNAME/panda-bouquet-hpp-calculator.git
cd panda-bouquet-hpp-calculator

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Buka browser
# -> http://localhost:5173
```

✅ Selesai! Aplikasi sudah berjalan.

---

## 🎯 First Time Usage

### 1. Dashboard
Mulai di halaman Dashboard untuk melihat overview dan statistik.

### 2. Kalkulator HPP (Main Feature)
Untuk menghitung HPP buket Anda:

1. **Tambah Bahan**
   - Klik tombol "Tambah Bahan"
   - Isi: Nama Bahan, Quantity, Harga Satuan
   - Sistem otomatis hitung Subtotal

2. **Tambah Biaya Operasional**
   - Isi: Packing, Lem, Listrik, Transport, Biaya Lain
   - Lihat Total Operasional otomatis

3. **Hasil Otomatis**
   - HPP = Total Bahan + Total Operasional
   - Harga Jual = HPP × 1.4 (termasuk 40% profit)

4. **Simpan Data**
   - **Simpan Template**: Untuk reuse di masa depan
   - **Simpan Riwayat**: Untuk tracking harga jual
   - **Export PDF**: Download laporan

### 3. Template Buket
Kelola template buket favorit Anda:
- **Gunakan Template**: Load ke kalkulator
- **Edit Template**: Modify bahan dan biaya
- **Hapus Template**: Remove dari list

### 4. Riwayat Perhitungan
Lihat semua perhitungan yang pernah dibuat:
- Cari berdasarkan nama buket
- Hapus riwayat individual
- Hapus semua riwayat sekaligus

### 5. Tentang Kami
Informasi Panda Bouquet dan link kontak.

---

## 💡 Tips & Tricks

### 🎯 Tips Menghitung HPP Akurat

1. **Masukkan Semua Bahan**
   - Termasuk kelopak, daun, warna water, dll
   - Jangan lupa tas/packaging

2. **Biaya Operasional Detail**
   - Packing: kardus, tissue, pita, dll
   - Lem: hot glue, floral tape, dll
   - Listrik: estimasi kulkas + AC
   - Transport: bensin, deliveries, dll

3. **Gunakan Template**
   - Simpan template untuk buket yang sering
   - Copy-paste lebih cepat daripada input ulang

4. **Monitor Riwayat**
   - Lihat tren harga jual
   - Bandingkan profitabilitas antar buket

### ⌨️ Keyboard Shortcuts

- **Enter** di form: Lanjut ke field berikutnya
- **Tab**: Navigate antar form fields
- **Delete/Backspace**: Hapus input

### 📱 Mobile Tips

- Gunakan **portrait mode** untuk form optimal
- Sidebar otomatis hamburger di mobile
- Scroll table horizontal untuk lihat semua kolom

---

## 🔄 Workflow Contoh

### Scenario: Hitung HPP Buket Wisuda

1. **Buka Kalkulator HPP**
2. **Tambah Bahan:**
   - Mawar Merah: 5 x Rp 5,000 = Rp 25,000
   - Baby's Breath: 10 x Rp 2,000 = Rp 20,000
   - Eucalyptus: 3 x Rp 3,000 = Rp 9,000
   - Total Bahan: Rp 54,000

3. **Biaya Operasional:**
   - Packing: Rp 10,000
   - Lem: Rp 3,000
   - Listrik: Rp 2,000
   - Total Operasional: Rp 15,000

4. **Hasil Otomatis:**
   - HPP: Rp 69,000
   - Jasa (40%): Rp 27,600
   - **Harga Jual: Rp 96,600**

5. **Simpan:**
   - Template: "Buket Wisuda Standar"
   - Riwayat: "Wisuda Tika"

6. **Export PDF** untuk dokumentasi

---

## 📊 Data Management

### LocalStorage
Semua data disimpan di browser Anda:
- Template buket
- Riwayat perhitungan
- Data kalkulator saat ini

**Catatan**: Data hilang jika clear browser cache.

### Backup Data
Untuk backup:
1. Export dari halaman History/Template
2. Screenshot atau copy ke notepad
3. Simpan di cloud storage

### Clear Data
```javascript
// Di browser console (F12):
localStorage.clear()
```

---

## ❌ Troubleshooting

### Problem: Data Hilang
**Solusi:**
- Cek apakah cache browser sudah clear
- Buka DevTools → Application → LocalStorage
- Refresh halaman

### Problem: Perhitungan Tidak Update
**Solusi:**
- Pastikan input tidak kosong
- Check apakah ada error di console (F12)
- Refresh halaman

### Problem: PDF Export Tidak Berfungsi
**Solusi:**
- Update browser ke versi terbaru
- Disable pop-up blocker
- Check browser console untuk error

### Problem: Sidebar Tidak Muncul
**Solusi:**
- Klik tombol hamburger (mobile)
- Refresh halaman
- Clear cache

---

## 📞 Need Help?

### FAQ

**Q: Bagaimana cara mengubah HPP?**
A: Update bahan atau biaya operasional, sistem akan auto-calculate.

**Q: Apakah ada backup cloud?**
A: Belum ada. Simpan template penting Anda sebagai PDF.

**Q: Bisa diakses offline?**
A: Ya! Aplikasi adalah Progressive Web App.

**Q: Berapa biaya?**
A: Gratis! 100% open source.

### Contact
- Instagram: @pandabouquet
- Email: support@pandabouquet.com
- WhatsApp: [Link]

---

## 🔗 Useful Links

- [Full Documentation](./README.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [GitHub Repository](https://github.com)
- [Report Issues](https://github.com/issues)

---

## ✅ Next Steps

1. **Coba Kalkulator** - Input buket sample
2. **Buat Template** - Simpan untuk reuse
3. **Explore Features** - Cek semua halaman
4. **Share Feedback** - Bantu kami improve!

---

**Siap mulai? Klik "Kalkulator HPP" atau buka aplikasi sekarang! 🚀**

---

## 📝 Version Info

- **App Version**: 1.0.0
- **Last Updated**: 2024
- **Status**: Ready for Production ✅
