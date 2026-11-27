# NOIRÉ — The Art of Dining

> **An Experience Beyond the Plate.**

NOIRÉ is a fictional contemporary fine-dining restaurant website designed as an editorial hospitality showcase. It pairs high-contrast food and architectural photography with restrained typography, selective GSAP motion, and an interactive, lazy-loaded Three.js 3D signature dish inspection experience.

*Note: NOIRÉ, Head Chef Thomas Fischer, the menu, prices, reservations, and location details are fictional illustrative elements created solely for this design concept.*

---

## Key Features

- **Cinematic Hero**: Full-viewport opening scene with directional lighting, parallax depth, and direct menu/reservation actions.
- **Interactive Signature Menu**: Five curated categories (*Starters*, *Main Courses*, *Seafood*, *Desserts*, *Drinks*) backed by centralized structured data, with an interactive dish inspection modal showing ingredients, description, illustrative pricing, and allergen information.
- **3D Signature Dish Showcase**: Lazy-loaded Three.js WebGL presentation of the *Noiré Cacao & Hazelnut Monolith* with procedural PBR materials (`MeshPhysicalMaterial`), `RoomEnvironment` studio reflections, on-demand rendering, layer separation slider, lighting mood presets (`Candlelight`, `Gallery`, `Twilight`), and automatic WebGL fallback.
- **Editorial Storytelling & Interior**: Minimalist presentation of culinary craftsmanship, Head Chef Thomas Fischer's philosophy, and architectural dining spaces.
- **Gallery & Keyboard Lightbox**: Curated visual archive with accessible full-screen lightbox navigation.
- **Demonstration Reservation Flow**: Validated guest booking form with instant confirmation summary clearly labeled as a frontend demonstration.
- **Performance & Accessibility**: Lazy-loaded imagery and 3D canvas, `prefers-reduced-motion` support, semantic landmarks, visible focus rings, and responsive mobile navigation.

---

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Engine**: Three.js (`WebGLRenderer`, `RoomEnvironment`, `OrbitControls`)
- **Motion**: GSAP + ScrollTrigger
- **Icons**: Lucide React

---

## Installation & Commands

```bash
# Install dependencies
npm install

# Start the development server (port 3000)
npm run dev

# Type-check the codebase
npm run lint

# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```text
├── index.html                  # HTML entry point & typography imports
├── metadata.json               # Application metadata
├── package.json                # Dependencies & scripts
├── README.md                   # Project documentation
├── LICENSE                     # Code & asset licensing terms
├── .gitignore                  # Git exclusion rules
└── src/
    ├── index.css               # Global Tailwind v4 stylesheet & tokens
    ├── main.tsx                # React mount entry
    ├── App.tsx                 # Root page orchestration & GSAP triggers
    ├── data/
    │   └── restaurantData.ts   # Centralized menu, chef, interior & gallery data
    ├── assets/images/          # Generated editorial food & interior photography
    └── components/
        ├── Navbar.tsx          # Minimalist sticky 3-zone header & mobile drawer
        ├── Hero.tsx            # Cinematic opening section
        ├── ExperienceSection.tsx
        ├── SignatureMenu.tsx   # Category-filtered menu & dish detail modal
        ├── Dish3DExperience.tsx# Lazy-loaded Three.js 3D signature dish viewer
        ├── ChefStory.tsx       # Chef biography & culinary philosophy
        ├── InteriorShowcase.tsx
        ├── GallerySection.tsx  # Editorial gallery & keyboard lightbox
        ├── ReservationSection.tsx
        ├── LocationContact.tsx # Fictional address, hours, map schematic & footer
        └── ResilientImage.tsx  # Lazy image loader with styled fallback
```

---

## Asset Attribution & Fictional Disclaimer

- All original source code in this repository is licensed under the terms defined in `LICENSE`.
- All culinary, portrait, and architectural images in `src/assets/images/` were generated specifically for this fictional concept project and are bundled locally for reliable offline/sandbox rendering.
- **NOIRÉ** is an independent fictional restaurant concept. Menu items, pricing, address (`148 Rue de Verneuil, Fictional Quarter`), phone number, and reservation confirmations are illustrative placeholders and do not represent an operating business.
