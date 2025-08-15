# 🎯 NamsoGen Clone - Credit Card Generator for Testing

A complete clone of the popular NamsoGen credit card generator, built for **educational and testing purposes only**. This application generates valid credit card numbers using the Luhn algorithm and provides BIN lookup functionality.

## ⚠️ **IMPORTANT DISCLAIMER**

This tool is created **STRICTLY for educational and testing purposes**. The generated credit card numbers are for:
- Software testing and validation
- Educational demonstrations of the Luhn algorithm
- API testing and development
- Learning purposes only

**🚫 DO NOT USE for any fraudulent activities or illegal purposes. The developers are not responsible for any misuse of this tool.**

## ✨ Features

### 🎯 Core Functionality
- ✅ **Credit Card Generation** - Generate valid card numbers using Luhn algorithm
- ✅ **BIN Lookup** - Get detailed information about card BINs
- ✅ **Multiple Card Types** - Support for Visa, Mastercard, American Express, etc.
- ✅ **Customizable Generation** - Set month, year, CVV, and quantity
- ✅ **Export Options** - Copy to clipboard or download as .txt file
- ✅ **Real-time Validation** - Instant validation of generated numbers

### 🎨 User Interface
- ✅ **Responsive Design** - Works perfectly on desktop and mobile
- ✅ **Modern UI** - Clean, intuitive interface with shadcn/ui components
- ✅ **Multi-language Support** - Language selector (UI ready)
- ✅ **Dark/Light Theme Support** - Adaptive design
- ✅ **Mobile App Promotion** - Header with download links

### 🔧 Technical Features
- ✅ **TypeScript** - Full type safety
- ✅ **Server-Side Rendering** - Next.js 15 with App Router
- ✅ **Component Library** - shadcn/ui for consistent design
- ✅ **Responsive Grid** - Tailwind CSS for styling
- ✅ **Performance Optimized** - Static generation ready

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Bun (recommended) or npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/namsogen-clone.git
   cd namsogen-clone
   ```

2. **Install dependencies**
   ```bash
   # Using Bun (recommended)
   bun install

   # Or using npm
   npm install
   ```

3. **Run development server**
   ```bash
   # Using Bun
   bun run dev

   # Or using npm
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
# Build the application
bun run build

# Start production server
bun run start
```

## 📖 Usage Guide

### Basic Card Generation

1. **Enter BIN Number** - Input the first 6 digits of the card
2. **Select Expiry Date** - Choose month and year or leave as "Random"
3. **Set CVV** - Enter specific CVV or leave blank for random
4. **Choose Quantity** - Number of cards to generate (1-500)
5. **Click Generate** - Generate your test cards
6. **Copy or Download** - Use the generated cards for testing

### BIN Lookup

1. Navigate to the BIN Lookup section
2. Enter a 6-digit BIN number
3. Click "Lookup" to get detailed information:
   - Bank name and country
   - Card brand and level
   - Contact information

### Export Options

- **Copy to Clipboard** - One-click copy for quick use
- **Download as TXT** - Save cards to a text file
- **Formatted Output** - Clean, readable format

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Package Manager**: [Bun](https://bun.sh/)
- **Deployment**: Static Export Ready

## 🏗️ Project Structure

```
namsogen-clone/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main application with generator
│   │   ├── layout.tsx        # Root layout component
│   │   ├── globals.css       # Global styles
│   │   └── ClientBody.tsx    # Client-side body wrapper
│   ├── components/ui/        # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── ...
│   └── lib/
│       └── utils.ts          # Utility functions
├── public/                   # Static assets
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind configuration
├── next.config.js           # Next.js configuration
└── README.md               # Project documentation
```

## 🧮 Algorithm Details

### Luhn Algorithm Implementation

The credit card validation uses the industry-standard Luhn algorithm:

```typescript
const luhnCheck = (cardNumber: string): boolean => {
  const digits = cardNumber.replace(/\D/g, '').split('').map(Number);
  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};
```

### Card Number Generation

1. Take user-provided BIN (first 6 digits)
2. Generate random middle digits
3. Calculate check digit using Luhn algorithm
4. Validate the complete number

## 🌐 Deployment

### Static Export

The project is configured for static export:

```bash
bun run build
```

Deploy the `out/` directory to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Cloudflare Pages

### Environment Variables

No environment variables required for basic functionality.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🚨 Legal Notice

- This tool generates **test credit card numbers only**
- Numbers are mathematically valid but **not linked to real accounts**
- **For educational and testing purposes only**
- Any misuse is strictly prohibited and illegal
- Developers are not responsible for any illegal activities

## 📞 Support

If you have questions or need help:
- Open an issue on GitHub
- Check the documentation
- Review the code comments

## 🙏 Acknowledgments

- Original NamsoGen application for inspiration
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Lucide](https://lucide.dev/) for the icon set
- Next.js team for the amazing framework

---

**⚠️ Remember: Use responsibly and only for legitimate testing purposes!**
