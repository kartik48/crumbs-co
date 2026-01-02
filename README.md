# Crumbs & Co. Website

A modern, responsive website for Crumbs & Co., a artisanal bakery based in Jodhpur, India.

## Features

- **Homepage** with auto-scrolling product carousel
- **Product Categories** showcase (Cookies, Shortbreads, Crackers, Gluten-Free, Desserts, Cakes)
- **Contact Page** with Google Maps integration
- **About Section** highlighting the brand story
- **Mobile-responsive** design
- **WhatsApp & Instagram** integration for easy ordering

## Tech Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Prisma** - Type-safe ORM for database
- **PostgreSQL** - Database

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd crumbs-co
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your database URL:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/crumbs_co"
```

4. Run database migrations
```bash
npx prisma migrate dev
npx prisma generate
```

5. Start the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
crumbs-co/
├── app/                    # Next.js App Router pages
│   ├── contact/           # Contact page
│   ├── generated/         # Prisma generated client
│   └── page.tsx           # Homepage
├── lib/                   # Utility functions
│   └── prisma.ts         # Prisma client
├── prisma/               # Database schema
│   └── schema.prisma     # Prisma schema
├── public/               # Static assets
│   ├── homepage/         # Featured homepage images
│   ├── logo/            # Company logo
│   ├── products/        # Product category images
│   └── images/          # General images
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma migrate dev` - Create and apply migrations

## Database Schema

The project includes models for:
- **Products** - Bakery items with images, categories, pricing
- **Categories** - Product categories
- **Locations** - Store locations and pop-up venues
- **Orders** - Order management (hidden for now)
- **Admin** - Admin authentication

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Database Hosting

Recommended database providers:
- [Vercel Postgres](https://vercel.com/storage/postgres)
- [Supabase](https://supabase.com)
- [Neon](https://neon.tech)
- [Railway](https://railway.app)

## Contact Information

**Crumbs & Co.**
- Phone: +91 91161 49993
- WhatsApp: [Message Us](https://wa.me/919116149993)
- Instagram: [@crumbsandco](https://instagram.com/crumbsandco)
- Location: D 82, Shankar Nagar, Near Pal Road, Jodhpur

## License

Private - All rights reserved by Crumbs & Co.
