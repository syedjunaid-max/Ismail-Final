# ARD Portfolio

A clean, simplified portfolio website for Ismail Zabiulla / Aquarenew Dynamics project.

## Tech Stack

- **React JS** (v18) — UI framework
- **React Router DOM** — page navigation
- **Framer Motion** — animations
- **Lucide React** — icons
- **Plain CSS** — styling (no Tailwind, no UI libraries)
- **Vite** — build tool

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

## Project Structure

```
portfolio/
├── index.html              # HTML entry point
├── package.json            # Dependencies
├── vite.config.js          # Vite config
├── public/
│   ├── IssuBhai.png        # Profile photo
│   ├── logo.jpeg           # Navbar logo
│   ├── favicon.png         # Browser icon
│   └── about/              # Gallery images (jpg1-9.jpeg)
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # App with routing
    ├── index.css           # All styles
    ├── components/
    │   ├── Navbar.jsx      # Navigation bar
    │   └── Footer.jsx      # Footer
    ├── pages/
    │   ├── Home.jsx        # Home / Hero page
    │   ├── About.jsx       # About + gallery
    │   ├── Contact.jsx     # Contact form
    │   └── NotFound.jsx    # 404 page
    └── lib/
        ├── i18n.js         # Translations (EN, Hindi, Urdu)
        └── LangContext.jsx # Language context provider
```

## Features

- ✅ Dark / Light mode toggle
- ✅ Multi-language support (English, Hindi, Urdu)
- ✅ Responsive mobile menu
- ✅ Animated page transitions
- ✅ Photo gallery with hover effects
- ✅ Contact form with validation
- ✅ Resume download button
- ✅ Social media links in footer

## Adding Resume PDF

Place your resume file in the `public/` folder named:
```
Issu Bhai Ka Resume.pdf
```
