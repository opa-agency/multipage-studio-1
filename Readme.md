# Studio - Award-Winning Design Agency

A modern, responsive design studio portfolio built with Vue 3, Vite, and Tailwind CSS v4. 

This is a **Vue.js port** of the Next.js 15 Studio template, with complete feature parity including:
- **Hash-based routing** with Vue Router for multi-page navigation
- **Responsive design** with Tailwind CSS v4 and custom theming
- **Smooth animations** using CSS keyframes and Vue transitions
- **Component library** with 25+ reusable Vue components
- **Modern tooling** with Vite 6 for fast development and production builds
- **Optimized assets** with fonts and images properly configured for SPA

## Project Structure

```
src/
├── components/          # 25+ reusable Vue components
│   ├── Button.vue
│   ├── Container.vue
│   ├── FadeIn.vue
│   ├── Footer.vue
│   ├── GridPattern.vue
│   ├── Logo.vue
│   ├── PageIntro.vue
│   ├── RootLayout.vue   # Main app layout with navigation
│   ├── Testimonial.vue
│   └── ... (and more)
├── pages/               # Page components
│   ├── Home.vue         # Fully implemented landing page
│   ├── About.vue
│   ├── Blog.vue
│   ├── BlogPost.vue
│   ├── Contact.vue
│   ├── Process.vue
│   ├── Work.vue
│   ├── CaseStudy.vue
│   └── NotFound.vue
├── router/              # Vue Router configuration (hash-based)
├── styles/              # Tailwind CSS v4 configuration
│   ├── tailwind.css     # Theme variables
│   ├── base.css         # Font definitions
│   └── typography.css   # Global styles
└── App.vue              # Root component

public/
├── fonts/               # Mona Sans variable font
└── images/              # Client logos and assets
```

## Key Features Migrated

### Components
- ✅ Layout system (RootLayout with navigation, header, footer)
- ✅ UI components (Button, Container, Border, etc.)
- ✅ Animation components (FadeIn, FadeInStagger with CSS animations)
- ✅ Media components (StylizedImage, GridPattern, Testimonial)
- ✅ List components (List, ListItem, GridList, GridListItem)
- ✅ Content components (PageIntro, SectionIntro, Blockquote, etc.)
- ✅ ContactSection component with office locations

### Styling
- ✅ Tailwind CSS v4 with custom theme variables
- ✅ Mona Sans font integration (variable font, woff2 format)
- ✅ Dark theme default (neutral-950 background, white text)
- ✅ Responsive grid layouts (sm:, lg: breakpoints)
- ✅ Custom radius scale and color palette

### Routing
- ✅ Hash-based routing (#/) for SPA compatibility
- ✅ 8 routes with lazy loading
- ✅ Dynamic routes for blog posts and case studies
- ✅ 404 fallback page

### Pages
- ✅ Home page with complete content
- ⏳ About, Blog, Contact, Process, Work pages (placeholders with PageIntro)

## Technologies

| Technology | Version | Purpose |
|----------|---------|---------|
| Vue | 3.5.13 | UI framework |
| Vue Router | 4.3.3 | Client-side routing |
| Vite | 6.4.1 | Build tool & dev server |
| Tailwind CSS | 4.1.15 | Utility-first CSS |
| PostCSS | 8.4.47 | CSS preprocessor |
| clsx | 2.1.1 | Conditional className utility |

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Push to `main` or `master` branch to auto-deploy to GitHub Pages.
