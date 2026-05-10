# Mall of America — Interactive Sales Deck

A cinematic, AI-powered interactive sales deck built for Mall of America — the largest retail and entertainment destination in North America.

## Live Demo
http://mall-of-america-deck-nu.vercel.app/

## Overview

This is not a static website or a slide deck exported to HTML. It is a purpose-built interactive sales tool designed to tell Mall of America's story through data, narrative, and AI — with the visual polish of a luxury brand and the interactivity of a modern web experience.

The primary audience is prospective tenants, sponsors, and event partners — decision-makers at brands, agencies, and production companies evaluating whether to invest in a presence at this property.

## The Unique Feature — ARIA

ARIA is an AI sales concierge built directly into the deck powered by OpenRouter. Instead of a salesperson manually walking prospects through a pitch, ARIA personally guides each visitor based on who they are:

- **Retail Tenants** → ARIA pitches foot traffic, demographics, occupancy rates
- **Brand Sponsors** → ARIA pitches 40M visitors, media impressions, activation spaces  
- **Event Partners** → ARIA pitches venue capacity, event types, past highlights

This directly solves the fragmented pitch problem described in the brief — no more jumping between files, videos, and spreadsheets.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework + routing |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations & transitions |
| OpenRouter API | ARIA AI concierge (free tier) |
| Shadcn/ui | UI components |
| Vercel | Deployment |

## Features

- Cinematic hero with animated gold gradient background
- Route-based navigation — each section has its own URL
- Non-linear navigation hub — prospects choose their own journey
- Animated stat counters triggered on scroll
- Demographic data visualizations with animated bars
- ARIA AI chatbot with quick reply suggestions
- Sticky navbar with active route highlighting
- Page transition animations between routes
- Fully responsive — desktop and tablet
- Gold loader animation on entry
- Keyboard-friendly navigation

## Sections & Routes

| Route | Section |
|---|---|
| `/` | Cinematic Hero Entry |
| `/explore` | Navigation Hub |
| `/overview` | Property Overview |
| `/retail` | Retail Leasing |
| `/entertainment` | Entertainment |
| `/events` | Events & Venues |
| `/sponsorship` | Partnerships |
| `/dining` | Dining & Lifestyle |

## AI Tools Used

- **OpenRouter (NVIDIA Nemotron)** — Powers ARIA sales concierge
- **Claude (Anthropic)** — Architecture planning and code generation
- **ChatGPT** — Copywriting and content refinement

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/ujjwalmishraazm/mall-of-america-deck.git
cd mall-of-america-deck
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add environment variables
Create `.env.local` in root:
```
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

Get your free API key at [openrouter.ai](https://openrouter.ai)

### 4. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Build for production
```bash
npm run build
npm start
```

## Project Structure

```
mall-of-america-deck/
├── app/
│   ├── api/aria/route.ts          # OpenRouter API endpoint
│   ├── explore/page.tsx           # Navigation hub
│   ├── overview/page.tsx          # Property overview
│   ├── retail/page.tsx            # Retail section
│   ├── entertainment/page.tsx     # Entertainment section
│   ├── events/page.tsx            # Events section
│   ├── sponsorship/page.tsx       # Sponsorship section
│   ├── dining/page.tsx            # Dining section
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Hero entry point
├── components/
│   ├── aria/
│   │   ├── ARIAButton.tsx         # Floating chat button
│   │   ├── ARIAPanel.tsx          # Chat panel UI
│   │   └── ARIAMessage.tsx        # Message component
│   ├── sections/
│   │   ├── Overview.tsx
│   │   ├── Retail.tsx
│   │   ├── Entertainment.tsx
│   │   ├── Events.tsx
│   │   ├── Sponsorship.tsx
│   │   └── Dining.tsx
│   ├── Hero.tsx
│   ├── NavigationHub.tsx
│   ├── Navbar.tsx
│   ├── StatCounter.tsx
│   ├── PageTransition.tsx
│   ├── SectionIndicator.tsx
│   ├── Loader.tsx
│   └── Footer.tsx
├── lib/
│   ├── mallData.ts                # All property data
│   └── ariaPrompt.ts              # ARIA system prompt
└── README.md
```

## Design Decisions

**Dark luxury aesthetic** — Black + gold (#C9A84C) inspired by luxury fashion brands like Louis Vuitton and Hermès. Every section feels premium and confident.

**Route-based navigation** — Each section lives at its own URL. A retail tenant can be sent directly to `/retail`. An event partner goes straight to `/events`. Clean, professional, and shareable.

**ARIA as the differentiator** — Every other submission will be a pretty website. ARIA makes this a sales tool. It personalizes the pitch in real time based on who the prospect is — exactly what the brief asked for.

**Modular architecture** — Every section is an isolated component. Adding new modules (luxury wing, venue-specific pages, leasing paths) requires zero refactoring.

**Inline styles over Tailwind** — Used inline styles for critical layout components to ensure consistent rendering across Tailwind v4 environments.

## What I Would Improve With More Time

- Add real Mall of America imagery and video assets
- Build dedicated sub-modules for leasing paths and venue booking
- Add ARIA voice mode using Web Speech API
- Add analytics to track which sections prospects engage with most
- Add a contact/inquiry form with email integration
- Further optimize mobile experience
- Add more micro-interactions and hover effects

## Deployment

Deployed on Vercel. Environment variables configured in Vercel dashboard under Settings → Environment Variables.

---

Built for the Mall of America commercial team.  
Designed to make prospects say: *"I need to be here."*
