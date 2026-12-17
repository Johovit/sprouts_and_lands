# Sprouts and Lands — Official Promotional Website

A cozy, whimsical pixel-art promotional website for the indie adventure game **Sprouts and Lands** by **Mosslight Studio**.

## Live Website
- **Hosted Website:** `https://<your-hosted-url>` *(update with your live Vercel / Netlify / GitHub Pages URL before submitting)*

## Official Game Details
- **Game Title:** Sprouts and Lands
- **Developer:** Mosslight Studio
- **Genre:** Cozy Pixel-Art Adventure
- **Release Date:** 24 February 2027
- **Release Time:** 3:30 PM IST
- **Platforms:** Steam and Epic Games Store
- **Price:** Free
- **Game Mode:** Single Player

## Key Website Features
- **Hero Showcase:** Full-bleed promotional artwork backdrop with 4-scene switcher, official logo, ambient fireflies, and primary CTAs.
- **About & Mini-Garden:** Game overview, official metadata ledger, 4-frame promotional artwork strip, and an interactive seedling planting/watering mini-widget.
- **Interactive Companion Showcase:** All five companions (**Lily**, **Bob**, **Bat**, **Honey**, and **Twinkle**) with Front, Side, and Walking sprite views, click-to-hop speech interactions, patrol walk animation, daylight/twilight toggle, and a 5-companion parade mode.
- **Key Features & Pixel Craft:** Core gameplay pillars plus an interactive toolbelt showcasing all 18 pixel icons, UI reference sheet, and empty UI frames.
- **Playable Meadow Arcade:** Three lightweight mini-games built directly into the site — **Meadow Hopper** (canvas runner), **Spore Catcher** (20s reflex catcher), and **Companion Match** (4×3 memory card flip), with mouse/touch/keyboard controls and `localStorage` best scores.
- **Environments Explorer:** Interactive showcase for Whispering Meadows, Starlight Mushroom Grove, Windmill Terrace Farms, and Moonlit Willow Lake.
- **Gameplay Gallery & Lightbox:** Mobile gameplay screenshots with full-screen lightbox preview, Prev/Next navigation, and keyboard controls (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Simulated Pre-booking System:** Frontend-only registration with full validation (name, email format, Steam/Epic platform), unique Booking ID (`SAL-2027-XXXX`) generation, `localStorage` persistence across reloads, confirmation pass, and Booking ID retrieval.
- **Release Countdown & Footer:** Live countdown to 24 February 2027 at 3:30 PM IST, store links, navigation, and community links.

## Tech Stack
- **HTML5** (semantic, accessible structure)
- **CSS3** (custom pixel-art & wooden parchment theme using official `COLOR_PALETTE.png` tokens, `@font-face` for `Minecraft` and `DM Serif Text`, responsive desktop & mobile layouts)
- **Vanilla JavaScript (ES6+)** (100% frontend-only, zero backend/database, `localStorage` persistence)

## Running Locally
Because this is a pure frontend static site, you can run it with any static web server:

```bash
# Option 1: Using Node.js (npx serve)
npx serve .

# Option 2: Using Python
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port shown in your terminal) in Google Chrome.
