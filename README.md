# 🐼 Panda Bouquet HPP Calculator

Aplikasi web modern untuk menghitung Harga Pokok Produksi (HPP) buket dengan mudah dan akurat. Dirancang khusus untuk usaha buket rumahan **Panda Bouquet** yang berdiri sejak 2024.

![Panda Bouquet](https://img.shields.io/badge/Panda%20Bouquet-2024-FBC0D6)
![React](https://img.shields.io/badge/React-18-61dafb)
![Vite](https://img.shields.io/badge/Vite-4-646cff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38B2AC)

## ✨ Fitur Utama

- **Kalkulator HPP Otomatis**: Hitung HPP buket berdasarkan bahan dan biaya operasional
- **Template Buket**: Simpan dan kelola template buket favorit
- **Riwayat Perhitungan**: Pantau semua perhitungan HPP Anda
- **Export PDF**: Download laporan perhitungan dalam format PDF
- **LocalStorage**: Semua data disimpan secara lokal di browser
- **Responsive Design**: Optimal di desktop, tablet, dan mobile
- **Modern UI**: Desain aesthetic dengan warna pink pastel dan elemen floral

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **PDF Export**: jsPDF
- **State Management**: React Hooks
- **Data Storage**: LocalStorage API

## 📋 Halaman yang Tersedia

1. **Dashboard** - Overview bisnis dan statistik
2. **Kalkulator HPP** - Halaman utama untuk menghitung HPP
3. **Template Buket** - Kelola template buket Anda
4. **Riwayat Perhitungan** - Lihat semua perhitungan yang telah disimpan
5. **Tentang Kami** - Informasi tentang Panda Bouquet

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ dan npm/yarn/pnpm

### Installation

```bash
# Clone repository
git clone <repository-url>
cd panda-bouquet-hpp-calculator

# Install dependencies
npm install

# Start development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Build untuk Production

```bash
npm run build
```

Output akan berada di folder `dist/`

### Preview Production Build

```bash
npm run preview
```

## 📦 Struktur Folder

```
src/
├── components/
│   ├── CalculatorForm.jsx      # Form input bahan dan biaya operasional
│   ├── FloralBackground.jsx     # Background dekoratif
│   ├── Header.jsx               # Header dengan toggle menu
│   ├── HistoryTable.jsx         # Tabel riwayat perhitungan
│   ├── ResultCard.jsx           # Card hasil perhitungan HPP
│   ├── Sidebar.jsx              # Sidebar navigasi
│   └── TemplateCard.jsx         # Card template buket
├── pages/
│   ├── AboutPage.jsx            # Halaman tentang kami
│   ├── CalculatorPage.jsx       # Halaman kalkulator HPP
│   ├── Dashboard.jsx            # Halaman dashboard
│   ├── HistoryPage.jsx          # Halaman riwayat
│   └── TemplatePage.jsx         # Halaman template
├── utils/
│   └── storage.js               # Utility functions dan LocalStorage
├── App.jsx                       # Komponen utama aplikasi
├── index.css                     # Global styles
└── main.jsx                      # Entry point

public/
├── index.html                    # HTML template
└── vite.config.js               # Konfigurasi Vite
```

## 🎨 Design System

### Warna Palet
- **Pink Pastel**: `#FBC0D6` (Primary)
- **Light Pink**: `#FDE8F0`
- **Cream**: `#FFFBF7` (Background)
- **Dark**: `#2D2D2D` (Text)

### Typography
- **Font**: Poppins (Modern & Feminine)
- **Heading**: Bold weights
- **Body**: Regular weight

### Components
- **Card**: Rounded-xl dengan shadow lembut
- **Buttons**: Hover effects smooth
- **Inputs**: Border pink pastel dengan focus state
- **Sidebar**: Hamburger menu di mobile

## 💾 Local Storage Keys

```javascript
panda_hpp_templates      // Template buket
panda_hpp_history       // Riwayat perhitungan
panda_calculator_data   // Data kalkulator saat ini
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Sidebar otomatis menjadi hamburger menu di ukuran mobile.

## 🔢 Rumus Perhitungan

```
Subtotal Bahan = Quantity × Harga Satuan

Total Bahan = Σ Subtotal Bahan

HPP = Total Bahan + Total Operasional

Jasa/Profit = HPP × 40%

Harga Jual Final = HPP × 1.4
```

## 🌐 Deployment

Aplikasi ini dapat di-deploy di:

- **Vercel** (Recommended)
  ```bash
  npm install -g vercel
  vercel
  ```
- **Netlify**
- **GitHub Pages**
- **Any static hosting**

## 📝 Fitur LocalStorage

Semua data berikut disimpan secara lokal di browser:

1. **Template Buket**
   - Nama template
   - Daftar bahan
   - Biaya operasional
   - Hasil HPP dan harga jual

2. **Riwayat Perhitungan**
   - Tanggal perhitungan
   - Nama buket
   - HPP dan harga jual

3. **Data Kalkulator Saat Ini**
   - Daftar bahan input
   - Biaya operasional

## 🎯 Use Cases

- ✅ Menghitung HPP buket dengan cepat dan akurat
- ✅ Membandingkan harga di antara berbagai jenis buket
- ✅ Menganalisis profitabilitas setiap buket
- ✅ Mendokumentasikan setiap perhitungan
- ✅ Menggunakan template untuk efisiensi

## 🚧 Fitur Masa Depan

- [ ] Multi-currency support
- [ ] Dark mode
- [ ] Backup ke cloud
- [ ] Print-friendly reports
- [ ] Export ke Excel
- [ ] Analytics dashboard

## 📄 Lisensi

MIT License - Panda Bouquet 2024

## 👥 Tentang Panda Bouquet

**Panda Bouquet** adalah usaha buket rumahan yang berdiri sejak 2024, menyediakan:
- 🎓 Buket Wisuda
- 🍫 Snack Bouquet
- 💰 Money Bouquet
- ✨ Custom Bouquet

Hubungi kami:
- Instagram: [@pandabouquet](https://instagram.com)
- TikTok: [@pandabouquet](https://tiktok.com)
- WhatsApp: [Chat dengan kami](https://wa.me)

## 💬 Feedback & Support

Untuk pertanyaan, saran, atau laporan bug, silakan hubungi kami melalui:
- Email: info@pandabouquet.com
- Instagram DM: @pandabouquet
- WhatsApp: [Link WhatsApp]

---

**Made with ❤️ for Panda Bouquet**
