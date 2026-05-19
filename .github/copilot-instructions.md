# Panda Bouquet HPP Calculator - Project Instructions

## Project Overview

This is a modern React + Vite web application for calculating production costs (HPP) of flower bouquets. The app is designed specifically for "Panda Bouquet," a home-based bouquet business established in 2024.

## Technology Stack

- **Framework**: React 18.2.0
- **Build Tool**: Vite 4.4.5
- **Styling**: Tailwind CSS 3.3.0
- **Icons**: Lucide React 0.263.1
- **PDF Export**: jsPDF 2.5.1
- **Deployment**: Vercel-ready

## Project Structure

```
.
├── src/
│   ├── components/          # React components
│   ├── pages/               # Page components
│   ├── utils/               # Utility functions
│   ├── App.jsx              # Main app component
│   ├── index.css            # Global styles with Tailwind
│   └── main.jsx             # App entry point
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vercel.json              # Vercel deployment config
├── package.json             # Dependencies
└── README.md                # Project documentation
```

## Available Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Key Features

1. **Kalkulator HPP** - Calculate production costs automatically
2. **Template Management** - Save and manage bouquet templates
3. **History Tracking** - Track all calculations
4. **PDF Export** - Download calculations as PDF
5. **LocalStorage** - All data stored locally in browser
6. **Responsive** - Mobile-friendly design

## LocalStorage Structure

- `panda_hpp_templates` - Saved bouquet templates
- `panda_hpp_history` - Calculation history
- `panda_calculator_data` - Current calculator data

## Color Palette (Tailwind Custom Colors)

```javascript
panda-pink: '#FBC0D6'      // Primary color
panda-light-pink: '#FDE8F0' // Light variant
panda-cream: '#FFFBF7'      // Background
panda-dark: '#2D2D2D'       // Text color
```

## Development Guidelines

### Component Structure
- Use functional components with React Hooks
- Keep components modular and reusable
- Use Tailwind CSS for styling
- Implement smooth transitions and hover effects

### State Management
- Use useState for component state
- Use useEffect for side effects
- LocalStorage utilities are in `src/utils/storage.js`

### Styling
- Use Tailwind utility classes
- Custom colors defined in tailwind.config.js
- Glass morphism effects available via `.glass` class
- Soft shadows via `.shadow-soft` and `.shadow-soft-lg`

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel will auto-detect Vite configuration
4. Deploy with `vercel.json` configuration

```bash
npm install -g vercel
vercel
```

### Manual Build

```bash
npm run build
# Output will be in `dist/` folder
# Deploy contents of dist/ to your hosting
```

## Design System

### Typography
- Font Family: Poppins (imported from Google Fonts)
- Weights: 400, 500, 600, 700

### Spacing
- Uses Tailwind default spacing scale
- Padding: 4px, 8px, 12px, 16px, etc.

### Border Radius
- Primary cards: `rounded-xl` (16px)
- Buttons: `rounded-lg` (8px)
- Inputs: `rounded-lg` (8px)

### Shadows
- Standard: `.shadow-soft`
- Large: `.shadow-soft-lg`
- Using Panda Pink with 10% opacity

## Common Tasks

### Adding a New Page
1. Create new file in `src/pages/`
2. Add menu item in Sidebar component
3. Add route case in App.jsx
4. Import component in App.jsx

### Adding a New Utility Function
1. Add function to `src/utils/storage.js`
2. Export function
3. Import where needed

### Styling New Components
1. Use Tailwind utility classes
2. Reference custom colors: `text-panda-pink`, `bg-panda-light-pink`
3. Use glass morphism: `glass` class for transparent backgrounds
4. Apply smooth transitions: elements auto-transition

## Performance Optimization

- Lazy loading with React.lazy() if pages grow large
- Memoization for expensive calculations
- LocalStorage caching to avoid re-renders
- Optimize images for web (if added)

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance with WCAG

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Clear LocalStorage
```javascript
// In browser console
localStorage.clear()
```

### Build Issues
```bash
rm -rf node_modules dist
npm install
npm run build
```

## Future Enhancements

- [ ] Multi-currency support
- [ ] Dark mode
- [ ] Cloud backup
- [ ] Excel export
- [ ] Analytics dashboard
- [ ] Multi-language support

## Contact & Support

For questions or issues:
- Instagram: @pandabouquet
- TikTok: @pandabouquet
- WhatsApp: [Contact]

---

**Last Updated**: 2024
**Version**: 1.0.0
