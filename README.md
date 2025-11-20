# CloudNet Solutions - Official Website

A modern, professional website for CloudNet Solutions built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- ⚡ Fast and responsive design
- 🎨 Professional UI with shadcn/ui components
- 📱 Mobile-first responsive layout
- 🔒 Contact form with validation
- 🎯 SEO optimized
- ♿ Accessible design
- 🌙 Dark/Light mode support

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Query
- **Form Handling**: React Hook Form + Zod

## 📦 Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:8080 in your browser

## 🏗️ Build for Production

```bash
# Build the project
npm run build

# Preview the build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Services.tsx    # Services section
│   ├── Solutions.tsx   # Solutions section
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer
├── pages/              # Page components
│   ├── Index.tsx       # Home page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── assets/             # Static assets
└── App.tsx             # Main app component
```

## 🚀 Deployment

### Option 1: Static Hosting (Netlify, Vercel, etc.)

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting provider

### Option 2: Traditional Web Server

1. Build the project: `npm run build`
2. Copy the contents of `dist/` to your web server's document root
3. Configure your web server to serve `index.html` for all routes (SPA routing)

## 📧 Contact Information

- **Email**: info@cloudnetsolutions.us
- **Phone**: +1 (518) 703-7773
- **Address**: 2222 W GRAND RIVER AVE STE A, OKEMOS, MI 48864

## 📄 License

Copyright © 2024 CloudNet Solutions. All rights reserved.
