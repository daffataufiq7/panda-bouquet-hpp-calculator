# 📁 Project Structure

Penjelasan detail struktur folder dan file dari Panda Bouquet HPP Calculator.

## Directory Tree

```
panda-bouquet-hpp-calculator/
├── .github/                      # GitHub configuration
│   └── copilot-instructions.md   # AI assistant instructions
│
├── .vscode/                      # VS Code settings (optional)
│   └── settings.json             # Editor configuration
│
├── src/                          # Source code
│   ├── components/               # Reusable React components
│   │   ├── CalculatorForm.jsx    # Form untuk input bahan & biaya
│   │   ├── FloralBackground.jsx  # Background dekoratif SVG
│   │   ├── Header.jsx            # Top header dengan toggle menu
│   │   ├── HistoryTable.jsx      # Tabel riwayat perhitungan
│   │   ├── ResultCard.jsx        # Card untuk display hasil HPP
│   │   ├── Sidebar.jsx           # Navigasi sidebar
│   │   └── TemplateCard.jsx      # Card untuk template buket
│   │
│   ├── pages/                    # Page/route components
│   │   ├── AboutPage.jsx         # Halaman tentang Panda Bouquet
│   │   ├── CalculatorPage.jsx    # Halaman kalkulator HPP (main)
│   │   ├── Dashboard.jsx         # Dashboard overview
│   │   ├── HistoryPage.jsx       # Halaman riwayat perhitungan
│   │   └── TemplatePage.jsx      # Halaman kelola template
│   │
│   ├── utils/                    # Utility functions
│   │   └── storage.js            # LocalStorage & calculator functions
│   │
│   ├── App.jsx                   # Main app component & routing
│   ├── index.css                 # Global styles & Tailwind
│   └── main.jsx                  # React entry point
│
├── public/                       # Static assets (optional)
│   └── (favicon, images, etc)
│
├── node_modules/                 # Installed dependencies
├── dist/                         # Production build output (generated)
│
├── .env.example                  # Environment variables template
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── index.html                   # HTML template
├── package.json                 # Dependencies & scripts
├── package-lock.json            # Lock file untuk reproducible builds
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── vite.config.js               # Vite bundler configuration
├── vercel.json                  # Vercel deployment config
│
├── README.md                    # Project documentation
├── QUICKSTART.md                # Quick start guide
├── DEPLOYMENT.md                # Deployment instructions
├── CONTRIBUTING.md              # Contribution guidelines
└── PROJECT_STRUCTURE.md         # This file
```

---

## 📦 Component Organization

### Components (`src/components/`)

Komponen-komponen reusable yang dapat digunakan di berbagai halaman.

#### CalculatorForm.jsx
**Fungsi**: Main form untuk input bahan dan biaya operasional
- Input management dengan useState
- Validasi form
- Handle add/remove/edit items
- Modal untuk save template & history

**Props**:
```javascript
{
  items: Array,              // Daftar bahan
  operationalCosts: Object,  // Biaya operasional
  onItemsChange: Function,   // Update items
  onOperationalChange: Function,
  onSaveTemplate: Function,
  onSaveHistory: Function,
  onExportPDF: Function,
  result: Object             // Hasil perhitungan
}
```

#### FloralBackground.jsx
**Fungsi**: SVG background dekoratif dengan elemen floral
- Tidak interaktif
- Pure visual component
- Soft opacity effects
- Panda accent minimalis

#### Header.jsx
**Fungsi**: Top header dengan tanggal dan sidebar toggle
- Sticky positioning
- Mobile hamburger menu
- Responsive design

#### HistoryTable.jsx
**Fungsi**: Tabel riwayat perhitungan dengan search
- Display riwayat dengan pagination
- Search functionality
- Delete individual items
- Responsive table scroll

#### ResultCard.jsx
**Fungsi**: Display hasil perhitungan HPP
- 4-column grid untuk breakdown
- Large highlight untuk final price
- Gradient styling

#### Sidebar.jsx
**Fungsi**: Navigation sidebar
- Menu items dengan icons (Lucide)
- Active state highlighting
- Mobile collapse support
- Brand header section

**Menu Items**:
- Dashboard
- Kalkulator HPP
- Template Buket
- Riwayat
- Tentang

#### TemplateCard.jsx
**Fungsi**: Card individual untuk display template
- Show summary template
- Item preview (max 3 items)
- Quick actions (Load, Edit, Delete)

---

## 📄 Pages Organization

### Pages (`src/pages/`)

Page-level components yang menggabungkan multiple components.

#### Dashboard.jsx
**Content**:
- Greeting message
- Statistics: total simulasi, template, rata-rata harga
- Quick action buttons
- Tips box

**State**:
- stats (derived dari LocalStorage)

#### CalculatorPage.jsx
**Content**:
- CalculatorForm component (main)
- ResultCard component (sticky di desktop)
- PDF export functionality

**Features**:
- Auto-calculate on input change
- Save to LocalStorage
- PDF generation dengan jsPDF

#### TemplatePage.jsx
**Content**:
- Grid of TemplateCard components
- Edit modal untuk template
- Empty state message

**Features**:
- Load template ke calculator
- Edit template details
- Delete template
- Search templates

#### HistoryPage.jsx
**Content**:
- HistoryTable component
- Statistics cards
- Clear all button

**Features**:
- Search by name
- Delete individual items
- View statistics

#### AboutPage.jsx
**Content**:
- About Panda Bouquet info
- Company features
- Contact links
- Social media buttons
- Footer info

---

## 🛠️ Utilities (`src/utils/`)

### storage.js

Central hub untuk semua utility functions.

#### Formatting Functions
```javascript
formatRupiah(amount)        // Format ke Rupiah Indonesia
formatDate(date)            // Format tanggal lokal
```

#### Storage Functions
```javascript
saveToLocalStorage(key, value)
getFromLocalStorage(key, defaultValue)
removeFromLocalStorage(key)
```

#### Calculation Functions
```javascript
calculateSubtotal(qty, price)
calculateTotalBahan(items)
calculateHPP(totalBahan, operationalCosts)
calculateJasa(hpp)
calculateHargaJual(hpp)
```

#### Validation Functions
```javascript
validateBahan(bahan)  // Validate single item
```

#### Constants
```javascript
storageKeys = {
  TEMPLATES: 'panda_hpp_templates',
  HISTORY: 'panda_hpp_history',
  CALCULATIONS: 'panda_hpp_calculations'
}
```

---

## 📊 Data Flow

### Component Hierarchy

```
App (Router & Layout)
├── Sidebar
├── Header
└── Pages
    ├── Dashboard
    │   └── (Stats from LocalStorage)
    │
    ├── CalculatorPage
    │   ├── CalculatorForm
    │   │   ├── Input Fields
    │   │   └── Modal (Save Template/History)
    │   └── ResultCard
    │
    ├── TemplatePage
    │   └── TemplateCard[]
    │       └── Modal (Edit)
    │
    ├── HistoryPage
    │   └── HistoryTable
    │
    └── AboutPage
```

### State Management

**Global State**: None (using LocalStorage instead)

**Component State**:
- App: currentPage, isSidebarOpen
- CalculatorPage: items, operationalCosts, result
- TemplatePage: templates, editingTemplate
- HistoryPage: history
- CalculatorForm: errors, templateName, showModal

**LocalStorage Keys**:
```
panda_hpp_templates      (Array)
panda_hpp_history        (Array)
panda_calculator_data    (Object)
```

---

## 🎨 Styling Architecture

### Tailwind Configuration

**Custom Colors** (`tailwind.config.js`):
```javascript
panda-pink:       '#FBC0D6'
panda-light-pink: '#FDE8F0'
panda-cream:      '#FFFBF7'
panda-dark:       '#2D2D2D'
```

**Custom Utilities** (`src/index.css`):
```css
.glass          /* Glass morphism effect */
.shadow-soft    /* Soft pink shadow */
.shadow-soft-lg /* Large soft shadow */
.fade-in        /* Fade animation */
.slide-in       /* Slide animation */
```

### Global Styles

**Typography**:
- Font: Poppins (Google Fonts)
- Body: 400 weight
- Headers: 600-700 weight

**Spacing**:
- Padding: 4px, 8px, 12px, 16px (Tailwind scale)
- Gap: 4-6 (Tailwind gap scale)

**Borders**:
- Radius: rounded-lg (8px), rounded-xl (16px)
- Color: border-panda-light-pink

---

## 🔄 File Dependencies

### Component Dependencies

```
App.jsx
├── Sidebar.jsx (icon: Lucide)
├── Header.jsx
└── Pages
    ├── Dashboard.jsx
    │   └── storage.js (getFromLocalStorage)
    │
    ├── CalculatorPage.jsx
    │   ├── CalculatorForm.jsx
    │   │   └── storage.js (validate, calculate)
    │   ├── ResultCard.jsx
    │   │   └── storage.js (formatRupiah)
    │   └── jsPDF (external)
    │
    ├── TemplatePage.jsx
    │   ├── TemplateCard.jsx
    │   │   └── storage.js (formatRupiah)
    │   └── storage.js
    │
    ├── HistoryPage.jsx
    │   ├── HistoryTable.jsx
    │   │   └── storage.js (format functions)
    │   └── storage.js
    │
    └── AboutPage.jsx
        └── (Lucide icons)

FloralBackground.jsx (standalone)
```

---

## 📦 Build Output

### Development Build
```
npm run dev
→ Vite server at http://localhost:5173
```

### Production Build
```
npm run build
→ dist/
   ├── index.html
   ├── assets/
   │   ├── index-xxxxx.js      (bundled React + code)
   │   └── index-xxxxx.css     (bundled Tailwind)
   └── favicon.ico (if any)
```

**File Size**: ~150-200KB (gzipped ~50KB)

---

## 🧪 Testing Structure

Untuk testing (jika ditambah di masa depan):

```
tests/
├── components/
│   ├── CalculatorForm.test.jsx
│   ├── ResultCard.test.jsx
│   └── ...
├── pages/
│   ├── Dashboard.test.jsx
│   └── ...
└── utils/
    └── storage.test.js
```

---

## 📝 Documentation Files

### Root Level Docs
- `README.md` - Main documentation
- `QUICKSTART.md` - Quick start guide
- `DEPLOYMENT.md` - Deployment instructions
- `CONTRIBUTING.md` - Contribution guidelines
- `PROJECT_STRUCTURE.md` - This file

### Config Files
- `package.json` - Dependencies & scripts
- `vite.config.js` - Vite bundler config
- `tailwind.config.js` - Tailwind CSS config
- `postcss.config.js` - PostCSS config
- `vercel.json` - Vercel deployment config
- `.eslintrc.json` - Linting config
- `.gitignore` - Git ignore rules
- `.env.example` - Environment template

---

## 🎯 Architecture Decisions

### Why No Backend?
- LocalStorage sufficient untuk use case ini
- Lebih sederhana & faster to deploy
- Semua data tetap lokal di client

### Why React Hooks?
- Functional components lebih modern
- Simpler state management
- Better code organization

### Why Tailwind CSS?
- Rapid development
- Consistent design system
- Small bundle size
- Great responsive support

### Why Vite?
- Much faster dev experience vs Webpack
- Smaller bundle size
- Native ES modules support
- Great for Vercel deployment

---

## 🔐 Security Considerations

### What's NOT Sensitive
- HPP calculations (business logic on client)
- Template data (stored locally)
- User inputs (no user authentication)

### Security Best Practices Used
- No external API calls
- No sensitive data transmission
- Clean input handling
- XSS prevention via React

---

## 🚀 Performance Optimizations

### Code Splitting
- Pages could use React.lazy() if needed
- Currently all bundled together (small app)

### Bundle Size
- No heavy dependencies
- Minimal CSS with Tailwind
- Tree-shaking enabled in Vite

### LocalStorage Strategy
- Separate keys untuk different data
- No compression needed (data is small)

---

## 📚 Adding New Features

### To Add New Component

1. Create `src/components/NewComponent.jsx`
2. Use functional component with hooks
3. Import where needed
4. Style dengan Tailwind

### To Add New Page

1. Create `src/pages/NewPage.jsx`
2. Add to App.jsx routing
3. Add menu item to Sidebar.jsx
4. Import page component

### To Add New Utility

1. Add function to `src/utils/storage.js`
2. Export function
3. Import di components yang membutuhkan

---

## 🔗 Related Files

- See [README.md](./README.md) for full documentation
- See [QUICKSTART.md](./QUICKSTART.md) for usage guide
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment info
- See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution

---

**Last Updated**: 2024
**Version**: 1.0.0
