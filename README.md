# Auto Bed Website

A modern, professional website showcasing Auto Bed - an innovative smart bed solution that automatically makes itself and provides personalized temperature control through Alexa integration.

## 🚀 Overview

Auto Bed Website is a fully responsive, modern web application built with Next.js 14. It features smooth animations, intuitive navigation, and a clean design that effectively communicates the product's innovative features and benefits.

## ✨ Features

- **Modern UI/UX Design** - Clean, professional interface with smooth transitions
- **Smooth Animations** - Engaging user experience powered by Framer Motion
- **Fully Responsive** - Optimized for mobile, tablet, and desktop devices
- **Performance Optimized** - Built with Next.js App Router for optimal performance
- **Type-Safe** - Full TypeScript support for reliable development
- **SEO Friendly** - Server-side rendering and optimized meta tags

## 🛠️ Tech Stack

- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready motion library
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Auto Bed"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application

## 🏗️ Build for Production

To create an optimized production build:

```bash
npm run build
npm start
```

The production server will start on port 3000 by default.

## 📁 Project Structure

```
├── app/                      # Next.js App Router directory
│   ├── page.tsx             # Homepage component
│   ├── about/               # About page route
│   │   └── page.tsx
│   ├── features/            # Features page route
│   │   └── page.tsx
│   ├── contact/             # Contact page route
│   │   └── page.tsx
│   ├── layout.tsx           # Root layout component
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── Navbar.tsx           # Navigation bar component
│   ├── Footer.tsx           # Footer component
│   ├── HeroSlider.tsx       # Hero section slider
│   ├── ImageSection.tsx     # Image display component
│   ├── BackToTop.tsx        # Scroll to top button
│   ├── ChatButton.tsx       # Chat interface button
│   ├── LoadingSpinner.tsx   # Loading indicator
│   └── PageTransition.tsx   # Page transition animations
├── public/                  # Static assets directory
│   └── images/              # Image assets
├── package.json             # Project dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Pages

The website consists of four main pages:

- **Homepage** (`/`) - Hero section, product overview, features, and call-to-action
- **About** (`/about`) - Information about Auto Bed and the company
- **Features** (`/features`) - Detailed feature descriptions
- **Contact** (`/contact`) - Contact form and information

## 📝 License

Copyright © 2026 Auto Bed - All Rights Reserved.

