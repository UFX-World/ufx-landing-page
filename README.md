# UFX World - Landing Page

A modern, fully responsive landing page for UFX World, a global AI community and tools brand. Built with React, Vite, and TailwindCSS.

## Features

- ✨ **Modern Design**: Minimalistic and tech-forward interface optimized for a global AI audience
- 🎨 **Full Dark Mode Support**: Toggle between light and dark themes with persistent user preference
- 📱 **Fully Responsive**: Mobile-first design that looks great on all devices (mobile, tablet, desktop)
- ⚡ **Fast Performance**: Built with Vite for rapid development and optimized production builds
- 🎭 **Smooth Animations**: Subtle fade-ins, slide-ups, and hover effects for a polished experience
- ♿ **Accessible**: Semantic HTML and ARIA labels for better accessibility
- 🚀 **Production-Ready**: Clean, modular code following React best practices

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Beautiful SVG icons

## Project Structure

```
ufx-landing/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx    # Header and navigation
│   │   ├── Hero.jsx          # Hero section with CTA
│   │   ├── Mission.jsx       # Mission and features
│   │   ├── Products.jsx      # Products/offerings
│   │   ├── Newsletter.jsx    # Community signup form
│   │   ├── Testimonials.jsx  # Testimonials and trust indicators
│   │   └── Footer.jsx        # Footer with links
│   ├── App.jsx               # Main app component with dark mode
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── index.html                # HTML entry point
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # TailwindCSS configuration
├── postcss.config.js         # PostCSS configuration
└── package.json              # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/pnpm/yarn

### Installation

1. Navigate to the project directory:
```bash
cd ufx-landing
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

Preview production build locally:
```bash
npm run preview
```

## Sections

1. **Navigation** - Sticky header with logo, navigation links, and dark mode toggle
2. **Hero** - Eye-catching hero section with tagline, description, and CTA buttons
3. **Mission** - "Our Mission" section with 4 feature cards
4. **Products** - "What We Build" section showcasing 4 main offerings
5. **Newsletter** - Community signup form with email validation
6. **Testimonials** - 3 testimonials from community members and trust badges
7. **Footer** - Links, social media, and copyright information

## Customization

### Colors

Modify the gradient colors in `tailwind.config.js`:
```js
colors: {
  'gradient-start': '#1e3a8a',
  'gradient-end': '#7c3aed',
}
```

### Content

Update text and descriptions in individual component files:
- `src/components/Hero.jsx` - Hero section content
- `src/components/Mission.jsx` - Mission and features
- `src/components/Products.jsx` - Product offerings
- `src/components/Testimonials.jsx` - Testimonials and social links

### Images/Icons

Replace placeholder icons from `lucide-react` or add your own SVGs:
```jsx
import { YourIcon } from 'lucide-react';
```

## Dark Mode

The dark mode is implemented using TailwindCSS's `dark:` variant and stores user preference in localStorage. Users can toggle it via the button in the navigation.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel at https://vercel.com
3. Vercel auto-detects Vite and deploys

### Netlify

```bash
npm run build
```

Connect the `dist` folder to Netlify.

### Traditional Hosting

1. Build the project: `npm run build`
2. Upload the `dist` folder to your web server

## Performance

- Optimized for fast load times
- Code splitting with Vite
- Minimal CSS with TailwindCSS
- Lazy-loaded components via React
- No external CSS dependencies

## License

MIT

## Support

For questions or issues, reach out to the UFX World community at hello@ufxworld.com

---

**Built with ❤️ for the global AI community**
