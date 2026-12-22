# EduLabX Architecture Guide

EduLabX is structured as a **single full-stack Next.js (App Router) TypeScript application** using a **Feature-Based Architecture** inside `src/`.

The goal of this structure is simple: any collaborator should be able to find where a page, simulator, shared component, backend API route, or data file lives within seconds.

---

## Directory Structure

```text
EduLabX/
├── docs/                                # Onboarding & setup documentation
│   ├── ARCHITECTURE.md                  # This guide
│   └── INSTALLATION.md                  # Local setup guide
│
├── public/                              # Static web assets (served at /...)
│   └── assets/
│       ├── adc-practicals/              # ADC diagrams, manuals, scanned pages
│       └── mpmc/                        # 8085 & 8051 trainer photos and SVGs
│
└── src/
    ├── app/                             # ROUTING & API ENTRYPOINTS ONLY
    │   ├── layout.tsx                   # Global shell (Header + Footer)
    │   ├── globals.css                  # Global Tailwind CSS styles
    │   ├── page.tsx                     # Landing page (/)
    │   ├── (marketing)/                 # Public info routes (/about, /contact, /campus-map)
    │   ├── (portal)/                    # Core learning portal (/branches/*, /labs/*)
    │   └── api/                         # Backend REST API endpoints (/api/*)
    │       ├── health/route.ts          # GET /api/health
    │       ├── branches/route.ts        # GET /api/branches
    │       ├── labs/route.ts            # GET /api/labs?branch=&q=
    │       ├── labs/[labSlug]/route.ts  # GET /api/labs/:labSlug
    │       └── experiments/
    │           ├── route.ts             # GET /api/experiments?lab=&category=
    │           └── [expId]/route.ts     # GET /api/experiments/:expId
    │
    ├── features/                        # FRONTEND FEATURES (grouped by domain)
    │   ├── branches/                    # Department/branch views
    │   ├── campus-map/                  # Interactive Leaflet campus map + data
    │   ├── labs/                        # Lab catalog, lab details, experiment reader
    │   └── simulators/                  # All interactive engineering simulators
    │       ├── index.ts                 # Barrel export for simulators
    │       ├── shared/                  # Generic waveform/math simulator
    │       ├── adc/                     # Communication & AM circuit workbenches
    │       └── mpmc/                    # 8085 & 8051 virtual trainers & code lab
    │
    ├── components/                      # SHARED UI (used across multiple features)
    │   ├── layout/                      # Header, Footer, PageHeader, CopyrightYear
    │   └── ui/                          # Reveal and generic reusable UI blocks
    │
    ├── server/                          # BACKEND BUSINESS LOGIC (server-only)
    │   ├── repositories/                # Data access (static data now, DB later)
    │   └── services/                    # Business rules, search, filtering
    │
    ├── services/                        # FRONTEND API CLIENTS (browser fetch wrappers)
    │   ├── apiClient.ts                 # Typed fetch helper + error handling
    │   └── labApi.ts                    # Typed client methods for /api/*
    │
    ├── data/                            # STATIC CURRICULUM & PRACTICAL CONTENT
    │   ├── labs.ts                      # Engineering branches & subject catalog
    │   └── experiments/                 # Practical experiment content by subject
    │       ├── index.ts                 # Combined registry of all practicals
    │       ├── adc.ts                   # Analog & Digital Communication practicals
    │       └── mpmc.ts                  # Microprocessors & Microcontrollers practicals
    │
    ├── types/                           # SHARED TYPESCRIPT TYPES
    │   ├── api.ts                       # ApiResponse<T>, ApiErrorResponse
    │   ├── experiment.ts                # PracticalData, ExperimentSummary, etc.
    │   └── lab.ts                       # Branch, Lab, CampusBuilding
    │
    └── lib/                             # SHARED CONSTANTS & PURE HELPERS
        └── constants.ts                 # Site config & canonical lab slugs
```

---

## How Frontend, API, and Backend Connect

Data flows strictly in one direction:

```text
Browser UI (src/features/*)
   │  calls
   ▼
Frontend API Client (src/services/*)
   │  fetch("/api/...")
   ▼
Next.js Route Handler (src/app/api/**/route.ts)
   │  calls
   ▼
Backend Service (src/server/services/*)
   │  calls
   ▼
Repository (src/server/repositories/*)
   │  reads
   ▼
Data Source (src/data/* today, Database tomorrow)
```

Server Components inside `src/app/**/page.tsx` can also call `src/server/services/*` directly on the server without an extra HTTP hop.

---

## Quick Guide: Where Should New Code Go?

- **Add a new page/URL**: Create `page.tsx` under `src/app/(marketing)/` or `src/app/(portal)/`. Keep `page.tsx` thin and put complex UI inside `src/features/<feature>/components/`.
- **Add a new API endpoint**: Create `src/app/api/<resource>/route.ts`, put business logic in `src/server/services/`, data access in `src/server/repositories/`, and a typed client helper in `src/services/`.
- **Add a new simulator**: Add components under `src/features/simulators/<subject>/` and export them from `src/features/simulators/index.ts`.
- **Add new experiment theory/procedure**: Update `src/data/experiments/<subject>.ts` and register it in `src/data/experiments/index.ts`.
- **Add a component used across unrelated pages**: Place it in `src/components/layout/` or `src/components/ui/`.
- **Add static images, diagrams, or PDFs**: Put them in `public/assets/<subject>/`.
