# Contributing to Panda Bouquet HPP Calculator

Terima kasih telah tertarik untuk berkontribusi! Berikut adalah panduan untuk berkontribusi ke project ini.

## 🎯 Code of Conduct

Kami berkomitmen untuk menjaga komunitas yang welcoming dan profesional. Semua kontribusi harus menghormati dan menghargai sesama contributors.

## 🔄 How to Contribute

### 1. Fork the Repository

```bash
# Fork di GitHub UI
# Clone fork Anda
git clone https://github.com/YOUR_USERNAME/panda-bouquet-hpp-calculator.git
cd panda-bouquet-hpp-calculator
```

### 2. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
# atau
git checkout -b fix/bug-fix-name
```

### 3. Make Your Changes

```bash
# Install dependencies (if first time)
npm install

# Start development server
npm run dev

# Make your changes
# Test locally
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "Type: Description of changes"
```

**Commit Types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style (formatting, semicolons, etc.)
- `refactor:` Code refactoring without behavior change
- `perf:` Performance improvements
- `test:` Tests
- `chore:` Build, dependencies, etc.

**Example:**
```
feat: Add export to Excel functionality
fix: Fix calculation error in operational costs
docs: Update installation guide
```

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create Pull Request

1. Go ke GitHub
2. Click "New Pull Request"
3. Select base branch: `main`
4. Select compare branch: `feature/your-feature-name`
5. Tulis deskripsi PR yang jelas
6. Click "Create Pull Request"

## ✅ Pull Request Guidelines

### PR Title
- Use clear, descriptive title
- Format: `Type: Description`

### PR Description
```markdown
## Description
Jelaskan perubahan yang Anda buat

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation
- [ ] Performance improvement
- [ ] Refactoring

## Related Issues
Fixes #(issue number)

## Testing
Jelaskan bagaimana Anda telah menguji perubahan ini

## Screenshots (if applicable)
Tambahkan screenshot untuk UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] I have performed a self-review
- [ ] I have tested the changes locally
- [ ] No new warnings generated
- [ ] I have added documentation if needed
```

## 📋 Coding Standards

### JavaScript/React

```javascript
// ✅ Good
const calculateHPP = (totalBahan, operationalCosts) => {
  return totalBahan + operationalCosts
}

// ❌ Avoid
const calcHPP = (tb, oc) => tb + oc

// Use meaningful variable names
const isTemplateValid = true

// Use functional components with hooks
export default function MyComponent() {
  const [state, setState] = useState(null)
  
  useEffect(() => {
    // effect code
  }, [])

  return <div></div>
}
```

### Styling

```javascript
// ✅ Use Tailwind classes
<div className="rounded-xl bg-white shadow-soft p-6">

// ❌ Don't mix styling approaches
<div style={{ borderRadius: '16px' }} className="p-6">

// Use custom colors defined in tailwind.config.js
<button className="bg-panda-pink text-white">
```

### File Structure

```
✅ Good:
- components/CalculatorForm.jsx
- pages/Dashboard.jsx
- utils/storage.js

❌ Avoid:
- CalculatorForm.jsx (without folder)
- CALCULATORFORM.jsx (wrong naming)
- calculator_form.js (wrong naming)
```

## 🧪 Testing

### Before Submitting PR

```bash
# Run linter
npm run lint

# Build project
npm run build

# Test locally
npm run dev

# Verify LocalStorage functionality
# Verify responsive design
# Verify all navigation works
```

## 📝 Documentation

### When Adding New Features

1. Update `README.md` jika ada user-facing changes
2. Add comments di code untuk logic kompleks
3. Update `.github/copilot-instructions.md` jika ada struktur baru

### Example Code Comments

```javascript
/**
 * Calculate total production cost (HPP)
 * @param {number} totalBahan - Total cost of materials
 * @param {number} operationalCosts - Operational expenses
 * @returns {number} Total HPP
 */
const calculateHPP = (totalBahan, operationalCosts) => {
  return totalBahan + operationalCosts
}
```

## 🚀 Feature Suggestions

Untuk fitur baru:

1. Open GitHub Issue dengan template "Feature Request"
2. Jelaskan use case dan benefit
3. Diskusikan dengan maintainers sebelum development
4. Jika approved, buat feature branch dan PR

## 🐛 Bug Reports

Jika menemukan bug:

1. Open GitHub Issue dengan template "Bug Report"
2. Sertakan:
   - Deskripsi bug
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Browser/device info
   - Screenshots jika relevan

## 📚 Project Structure untuk Kontributor

```
src/
├── components/          # Reusable components
├── pages/              # Page components
├── utils/              # Utility functions & helpers
│   └── storage.js      # LocalStorage utilities
└── App.jsx             # Main app component
```

### Adding a New Component

1. Create file di `components/`
2. Use functional component dengan hooks
3. Export default component
4. Import di halaman yang membutuhkan

### Adding a New Page

1. Create file di `pages/`
2. Export default page component
3. Add route di `App.jsx`
4. Add menu item di `Sidebar.jsx`

## 🔍 Code Review Process

- Maintainers akan review PR
- Mungkin ada requested changes
- Address feedback dan push updates
- PR akan di-merge setelah approval

## 📞 Getting Help

Jika stuck atau punya pertanyaan:

1. Check existing issues dan discussions
2. Ask di PR comments
3. Contact via email atau Instagram

## 🙏 Thank You!

Terima kasih telah berkontribusi ke Panda Bouquet HPP Calculator!

---

**Happy Contributing! 💪**
