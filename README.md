# Bel-Air Residences Web App

A modern real estate landing page for Bel-Air Residences built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This project showcases Bel-Air Residences through a polished landing page experience with:

- hero section
- about section
- house model showcase
- amenities carousel
- site location section
- nearby facilities carousel
- contact section
- dedicated pages for each house model

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  models/[slug]/page.tsx

components/home/
  Hero.tsx
  About.tsx
  Navbar.tsx
  HouseModels.tsx
  Amenities.tsx
  SiteLocation.tsx
  NearbyFacilities.tsx
  Contact.tsx
  Footer.tsx
  data.ts

public/images/
  hero-pic.jpg
  logo.png
  site-map.png
  Amenities/
  house-models/
  nearby-facilities/
```

## House Model Pages

The following model pages are generated from shared data:

- `/models/athena`
- `/models/samantha`
- `/models/alendra`

## Notes

- Images are loaded from the `public/images` folder.
- Most reusable content lives in `components/home/data.ts`.
- The landing page is composed in `app/page.tsx`.

## Development Notes

If you run `npm` from the parent folder by mistake, move into the app folder first:

```bash
cd bel-air-web
```

Then run:

```bash
npm run dev
```

## Status

This project is currently set up as a frontend real estate showcase and is ready for:

- backend form integration
- CMS/content updates
- additional property pages
- deployment
