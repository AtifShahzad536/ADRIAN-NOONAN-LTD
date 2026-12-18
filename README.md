# Adrian Noonan Ltd — Client Website Mockup

A bespoke homepage mockup for **Adrian Noonan Ltd**, a building and property refurbishment contractor based in Kentish Town, North London (NW5).

## Overview

- **Stack:** React, TypeScript, Vite, Lucide Icons
- **Design System:** British heritage architectural palette (`#172B3A` deep navy, `#F6F3ED` warm cream, `#A85D45` terracotta, `#B59A70` muted gold), Playfair Display serif headings paired with Inter body typography, and a strict `2px` architectural corner radius throughout.
- **Photography:** Locally stored representative architectural and craftsmanship photography configured in `src/data/images.ts` for straightforward replacement with verified project photography before launch.
- **Business Accuracy:** Uses only verified business details, contact numbers (`020 7485 6278` / `07916 324991`), email (`adrian_noonan_6@hotmail.com`), company registration number (`08235490`), and Which? Trusted Traders metrics (`4.8/5`, `36 reviews`, `100% recommended`).

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

- `src/data/` — Business details, services, gallery items, review themes, navigation, and centralised image configuration (`images.ts`).
- `src/styles/` — CSS custom properties (`variables.css`), typography, animations, global rules, and responsive breakpoints.
- `src/components/common/` — Reusable `Button`, `Container`, `SectionHeading`, `ImageFrame`, `RatingStars`, and `ScrollToTop`.
- `src/components/layout/` — `TopBar`, `Navbar`, `MobileMenu`, `MobileBottomBar`, and `Footer`.
- `src/components/sections/` — All 12 homepage sections in order.
- `src/components/forms/` — Accessible `QuoteForm` with client-side validation and photo upload support.
