# Crumbs & Co - Project Setup Guide

## Tech Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Type-safe ORM for database access
- **PostgreSQL** - Relational database

### Authentication
- To be set up (NextAuth.js or Clerk recommended)

### Deployment
- **Vercel** - Optimized for Next.js (free tier available)

---

## Project Structure

```
crumbs-co/
├── app/                      # Next.js App Router
│   ├── generated/           # Prisma generated client
│   ├── api/                 # API routes (to be created)
│   ├── admin/               # Admin panel pages (to be created)
│   ├── products/            # Product pages (to be created)
│   └── page.tsx             # Home page
├── lib/                     # Utilities and helpers
│   └── prisma.ts            # Prisma client singleton
├── prisma/                  # Database schema and migrations
│   └── schema.prisma        # Database models
├── public/                  # Static assets
│   ├── logo/               # Company logo
│   ├── products/           # Product images by category
│   │   ├── breads/
│   │   ├── cakes/
│   │   ├── pastries/
│   │   ├── cookies/
│   │   └── custom/
│   └── images/             # General images
│       ├── locations/
│       ├── popups/
│       ├── team/
│       └── banners/
└── components/             # React components (to be created)
```

---

## Database Models

### Product
- Stores all bakery products
- Fields: name, description, price, images, category, availability
- Supports multiple images per product
- Featured products can be highlighted on homepage

### Category
- Organizes products (Breads, Cakes, Pastries, Cookies, Custom)
- Includes ordering for custom display sequence

### Location
- Tracks permanent stores, pop-ups, and online availability
- Contact info for WhatsApp/Instagram links
- Start/end dates for temporary pop-ups

### Order
- Complete order management system
- Currently hidden but fully functional
- Ready to activate when needed

### Admin
- Secure admin authentication
- Manages content updates

---

## Getting Started

### 1. Database Setup

You have two options:

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL locally
# Update DATABASE_URL in .env with your local database
DATABASE_URL="postgresql://username:password@localhost:5432/crumbs_co"
```

**Option B: Cloud Database (Recommended for beginners)**
```bash
# Use Vercel Postgres (free tier)
# Or Supabase, Neon, or Railway
```

### 2. Run Migrations
```bash
npx prisma migrate dev --name init
```

### 3. Generate Prisma Client
```bash
npx prisma generate
```

### 4. Start Development Server
```bash
npm run dev
```

Visit http://localhost:3000

---

## Development Workflow

### Adding Products (via Admin Panel - to be built)
1. Log into admin panel
2. Upload product images to `/public/products/[category]/`
3. Add product details in admin
4. Set availability and featured status

### Managing Images
- Place images in appropriate `/public` folders
- Reference them in code: `/products/cakes/chocolate-cake.jpg`
- Recommended size: 1200x1200px or 1200x800px
- Keep under 500KB for performance

---

## Features Roadmap

### Phase 1 (Current Focus)
- [x] Project setup
- [x] Database schema
- [ ] Admin authentication
- [ ] Admin product management panel
- [ ] Public product showcase pages
- [ ] Location/pop-up display
- [ ] WhatsApp/Instagram contact links

### Phase 2 (Future)
- [ ] Activate ordering system
- [ ] Shopping cart
- [ ] Order confirmation emails
- [ ] Customer order tracking

---

## Environment Variables

Create/update `.env` file:

```env
# Database
DATABASE_URL="postgresql://..."

# Authentication (to be added)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Other services (if needed)
# CLOUDINARY_URL="..."
# SENDGRID_API_KEY="..."
```

---

## Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Database will need to be hosted separately (Vercel Postgres, Supabase, etc.)

---

## Commands Cheat Sheet

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server

# Database
npx prisma studio        # Open database GUI
npx prisma migrate dev   # Create migration
npx prisma generate      # Generate Prisma Client
npx prisma db push       # Push schema without migration

# Linting
npm run lint             # Run ESLint
```

---

## Support & Resources

- Next.js Docs: https://nextjs.org/docs
- Prisma Docs: https://www.prisma.io/docs
- Tailwind Docs: https://tailwindcss.com/docs
- Vercel Docs: https://vercel.com/docs
