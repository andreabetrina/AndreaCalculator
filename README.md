# 🚀 CalcX - Professional Web Application

A feature-rich, modern calculator web application with a beautiful UI, multiple themes, and advanced functionality.

## ✨ Features

### 🧮 Standard Calculator
- Basic arithmetic operations (+, -, ×, ÷)
- Percentage calculations
- Decimal support
- Bracket support ( )
- Clear and backspace functions
- Continuous calculations
- Real-time preview
- Error handling (division by zero)

### 🔬 Scientific Calculator
- Square root (√), Square (x²), Cube (x³)
- Power operations (x^y)
- Trigonometric functions: sin(), cos(), tan()
- Inverse trigonometric: sin⁻¹(), cos⁻¹(), tan⁻¹()
- Logarithms: log(), ln()
- Mathematical constants: π (pi), e
- Factorial (x!)
- Absolute value |x|

### 📏 Unit Converter
- **Length**: cm, m, km
- **Weight**: g, kg
- **Temperature**: Celsius, Fahrenheit, Kelvin
- Instant conversion with swap functionality

### 💱 Currency Converter
- INR (Indian Rupee)
- USD (US Dollar)
- EUR (Euro)
- GBP (British Pound)
- Real-time conversion with swap functionality

### 🎤 Voice Input
- Speech-to-text calculator input
- Supports natural language like:
  - "five plus two"
  - "square root of nine"
  - "ten times three"
- Auto-calculation after voice input

### 📊 History Panel
- Saves last 20 calculations
- Shows expression + result + timestamp
- Clear history option
- Persistent storage (saved in browser)

### 📄 PDF Export
- Export calculation history to printable PDF
- Formatted table with timestamps
- Print-ready layout

### 🎨 Theme Changer (5 Themes)
1. **Light Mode** - Clean pastel purple theme
2. **Dark Mode** - Elegant dark theme
3. **Neon Theme** - Cyberpunk-inspired colors
4. **Minimal White** - Ultra-clean minimalist design
5. **Gradient Theme** - Beautiful gradient backgrounds

### 🎯 Modern UI/UX Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Glassmorphism design
- ✅ Smooth animations and transitions
- ✅ Hover effects on all buttons
- ✅ Ripple click effects
- ✅ Beautiful digital display
- ✅ Tab-based navigation
- ✅ Keyboard support
- ✅ Accessibility features

## 📱 Install as Mobile/Desktop App (PWA)

CalcX is a **Progressive Web App** - you can install it like a native app!

### On Mobile (Android/iOS):
1. Open CalcX in Chrome/Safari
2. Tap the browser menu (⋮ or Share button)
3. Select "Add to Home Screen" or "Install App"
4. The app icon will appear on your home screen
5. Open like any other app - works offline!

### On Desktop (Chrome/Edge):
1. Open CalcX in Chrome or Edge
2. Look for install icon (⊕) in address bar
3. Click "Install CalcX"
4. App opens in its own window
5. Access from Start Menu/Applications

### Features:
- ✅ Works offline after first load
- ✅ Fast loading from cache
- ✅ Appears in app drawer/start menu
- ✅ Full-screen experience
- ✅ No browser UI clutter

## 🚀 How to Run Locally

### Method 1: Direct Open
1. Navigate to the project folder: `C:\AndreaCalculator`
2. Double-click `index.html` to open in your default browser

### Method 2: Live Server (Recommended)
1. Install VS Code extension: "Live Server"
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser will open at `http://127.0.0.1:5500`

### Method 3: Python HTTP Server
```bash
# Navigate to project folder
cd C:\AndreaCalculator

# Python 3
python -m http.server 8000

# Open browser to: http://localhost:8000
```

### Method 4: Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Navigate to project folder
cd C:\AndreaCalculator

# Run server
http-server -p 8000

# Open browser to: http://localhost:8000
```

## ⌨️ Keyboard Shortcuts

When on Standard or Scientific calculator tabs:

| Key | Action |
|-----|--------|
| `0-9` | Number input |
| `.` | Decimal point |
| `+` `-` `*` `/` `%` | Operators |
| `(` `)` | Brackets |
| `Enter` | Calculate result |
| `Escape` | Clear all |
| `Backspace` | Delete last character |

## 🎤 Voice Commands

Click the microphone button and say:
- "five plus two" → 5+2
- "ten minus three" → 10-3
- "six times four" → 6*4
- "twenty divided by five" → 20/5
- "square root of sixteen" → √16
- "three squared" → 3²
- "two cubed" → 2³

**Note:** Voice input requires Chrome, Edge, or Safari browser with microphone permissions.

## 📁 Project Structure

```
AndreaCalculator/
│
├── index.html          # Main HTML structure
├── style.css           # Complete styling with themes
├── script.js           # All JavaScript functionality
├── manifest.json       # PWA manifest file
├── service-worker.js   # Service worker for offline support
├── icon-192.png        # App icon (192x192)
├── icon-512.png        # App icon (512x512)
└── README.md           # Documentation
```

## 🎨 Theme System

The calculator uses CSS variables for easy theme switching. Themes are stored in browser's localStorage and persist across sessions.

To change theme:
1. Click the theme button (moon/sun icon) in the header
2. Select your preferred theme from the modal
3. Theme is automatically saved

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with CSS Grid, Flexbox, animations
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Web APIs**:
  - Web Speech API (voice input)
  - LocalStorage API (history & theme persistence)
  - Window.print() (PDF export)

### Browser Support
- ✅ Chrome/Edge 90+ (full support)
- ✅ Firefox 88+ (full support)
- ✅ Safari 14+ (full support)
- ⚠️ IE 11 (not supported)

### Performance
- Lightweight (~50KB total)
- No external dependencies
- Fast load time
- Optimized animations
- Efficient calculations

## 🎯 Future Enhancements (Optional)

### Potential Improvements:
1. **Live Currency API Integration**
   - Use real-time exchange rates from APIs like:
     - exchangerate-api.com
     - fixer.io
     - currencyapi.com

2. **More Unit Conversions**
   - Area (sq m, sq ft, acres)
   - Volume (L, ml, gallons)
   - Speed (km/h, mph, m/s)
   - Time (seconds, minutes, hours)

3. **Advanced Scientific Features**
   - Matrix calculations
   - Complex numbers
   - Statistical functions
   - Graph plotting

4. **Enhanced History**
   - Search/filter history
   - Import/export history as JSON
   - Cloud sync option

5. **More Themes**
   - Custom theme creator
   - Material Design theme
   - High contrast mode for accessibility

6. **Additional Features**
   - Programmer mode (binary, hex, oct)
   - Date calculator
   - Loan/mortgage calculator
   - Tip calculator
   - BMI calculator

## 🐛 Known Limitations

1. Currency rates are static (not live API)
2. Voice input requires specific browser support
3. PDF export opens print dialog (native browser feature)
4. Complex nested scientific expressions may need careful syntax

## 📝 Code Quality

### Features:
- ✅ Clean, commented code
- ✅ Consistent naming conventions
- ✅ Separated concerns (HTML/CSS/JS)
- ✅ DRY principles followed
- ✅ Error handling implemented
- ✅ Responsive design patterns

## 🔒 Privacy

- All data stored locally in browser
- No external API calls (except optional voice recognition)
- No cookies or tracking
- No personal data collection

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (full layout)
- **Tablet**: 481px - 768px (optimized layout)
- **Mobile**: < 480px (compact layout)

## 🎓 Learning Resources

This project demonstrates:
- Modern CSS techniques (Grid, Flexbox, Custom Properties)
- JavaScript ES6+ features (arrow functions, template literals, destructuring)
- Web APIs (Speech Recognition, LocalStorage, Print)
- Responsive design principles
- Theme implementation with CSS variables
- DOM manipulation and event handling

## 🤝 Contributing

To modify or enhance:
1. Edit `style.css` for visual changes
2. Edit `script.js` for functionality
3. Edit `index.html` for structure
4. Test in multiple browsers
5. Ensure responsive design works

## 📄 License

Free to use for personal and educational purposes.

## 🎉 Credits

**Developed by:** CalcX Team
**Version:** 1.0.0
**Last Updated:** December 2025

---

## 💡 Quick Start Tips

1. **First Time Use**: Try all 5 themes to find your favorite!
2. **Voice Feature**: Grant microphone permission when prompted
3. **Keyboard Users**: Use keyboard shortcuts for faster calculations
4. **Mobile Users**: Tap theme button for theme selector
5. **History**: Your calculations are automatically saved!

---

**Enjoy your CalcX! 🎊**

For questions or issues, check the console (F12) for helpful messages.
