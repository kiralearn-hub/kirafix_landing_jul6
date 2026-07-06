# KiraFix Innovation Labs — Landing Page (PRD)

## Original Problem Statement
Build a standalone, high-converting B2B landing page for **KiraFix Innovation Labs** — a new launch by Hopper AI Modern Innovative Solutions. Modern, incisive, AI-forward. Deep orange + gray on clean white. Use only the 3 provided images (concept, services, newlogo). Include Trusted By logos for GE Capital, Aviva Life Insurance, British Telecom, Rio Tinto.

## Architecture
- **Frontend**: React (CRA + craco) + Tailwind + shadcn/ui + sonner. Fonts: Chivo (display) + Karla (body).
- **Backend**: FastAPI + MongoDB (Motor). Endpoints under `/api`:
  - `POST /api/leads` — Contact form submission (validates EmailStr)
  - `GET /api/leads` — List captured leads
  - `POST /api/status`, `GET /api/status` — Retained from template
- **Storage**: MongoDB collection `leads`

## Sections
1. Sticky Nav with Talk-to-an-Expert CTA + mobile menu
2. Hero — brand launch, headline, subheadline, CTA + phone
3. Trusted By — 4 styled brand tiles (GE Capital, Aviva, BT, Rio Tinto)
4. Concept — pillars + concept image
5. Services — 6 service cards + services poster image
6. Framework — 5-step KiraFix approach + Why/Who/Impact tri-column
7. Founder — Seema Bassi with awards & speaker highlights (dark theme)
8. Contact — form + direct contact rows (phone / email / web / LinkedIn / Instagram)
9. Footer — brand + explore + reach us

## What's Implemented (2026-12)
- Full landing page with all 9 sections, brand-consistent design tokens
- Backend leads capture (validated) + list endpoint
- Sonner toaster for form UX; success screen with data-testid=contact-success
- Data-testids across all interactive elements
- Mobile responsive nav, form, grids
- Passed backend + frontend testing agent (100%)

## Backlog / Next Actions
- P1: Rate limit `/api/leads`
- P1: Add simple admin view to browse leads (or forward to email via SendGrid/Resend)
- P2: Add email auto-reply to lead submitter
- P2: FAQ + testimonials section when case studies are available
- P2: Analytics + conversion tracking

## Test Credentials
None — no auth on this landing page.
