# South African Healthcare Rating Platform

A comprehensive Next.js application for rating healthcare professionals and institutions across South Africa, built with full POPIA (Protection of Personal Information Act) compliance.

## Features

### Core Functionality
- **Professional Search**: Autocomplete search for healthcare professionals by name and surname
- **Institution Selection**: Dropdown selection of hospitals and clinics where services were received
- **Multi-Category Rating System**: 
  - Professionalism (1-5 stars)
  - Communication (1-5 stars)
  - Wait Time (1-5 stars)
- **Qualitative Reviews**: Text area for detailed feedback
- **Institutional Aggregation**: Automatic calculation of overall quality scores for hospitals/clinics

### User Experience
- **Step-by-Step Wizard**: 3-step guided rating process to prevent cognitive overload
- **Accessibility-First Design**: Clean medical aesthetic with large fonts and clear navigation
- **Province-Based Filtering**: View top-rated institutions by South African province

### Compliance & Security
- **POPIA Compliance**: Clear consent checkboxes, privacy notices, and data handling transparency
- **Verification System**: Patient verification badges for authenticated ratings
- **Data Protection**: Secure handling of sensitive healthcare information

## Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Prisma ORM with SQLite
- **UI Components**: Radix UI with shadcn/ui
- **Forms**: React Hook Form with Zod validation

## Getting Started

First, install dependencies and set up the database:

```bash
# Install dependencies
npm install

# Initialize database
npm run db:push

# Seed sample data (includes SA hospitals)
npm run db:seed

# Run development server
npm run dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
