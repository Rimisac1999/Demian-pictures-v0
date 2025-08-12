# Demian Pictures Website

A modern, cinematic website for Demian Pictures — an independent UK-based film production company.

## 🚀 Features

- **Cinematic Design**: Purple-accent palette with grayscale backgrounds and bold, artsy typography
- **Responsive**: Fully responsive across devices
- **Fast Performance**: Built with Next.js 14 and optimized for speed
- **SEO Optimized**: Proper meta tags and structured data
- **Project Slate**: Dedicated sections for current and future films
- **Business Model**: Clear short/medium/long-term strategy presentation
- **Contact**: Interactive form with validation
- **Smooth Animations**: Framer Motion to enhance the UX

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS (custom purple + grayscale palette)
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Fonts**: Oswald, Bebas Neue, Source Sans 3 (via `next/font`)

## 📦 Installation

1. Clone the repository
   ```bash
   git clone https://github.com/Rimisac1999/demain-pictures.git
   cd demain-pictures
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Run the development server
   ```bash
   npm run dev
   ```

4. Open your browser
   Navigate to http://localhost:3000

## 🏗️ Project Structure

```
demain-pictures/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout (metadata + fonts)
│   └── page.tsx             # Homepage composition
├── components/
│   ├── Header.tsx           # Navigation + logo
│   ├── Hero.tsx             # Hero section (purpose & CTA)
│   ├── Projects.tsx         # Project slate (TESS, SHIPS IN THE NIGHT) + Festival strategy + Looking Ahead
│   ├── About.tsx            # Founding team (Masha de Bonneval, Melville Simon)
│   ├── BusinessModel.tsx    # Short/Medium/Long-term plan
│   ├── Contact.tsx          # Contact form + information
│   └── Footer.tsx           # Footer links & socials
├── public/                  # Static assets (logo + images)
├── tailwind.config.js       # Tailwind config (colors + font families)
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies and scripts
```

## 🎨 Customization

### Colors
Defined in `tailwind.config.js`:
- **Primary (purple)**: `primary-50` → `primary-900`
- **Secondary (grayscale)**: `secondary-50` → `secondary-900`

### Fonts
Configured via `next/font` in `app/layout.tsx` and applied in `app/globals.css`:
- Headings: `Bebas Neue`
- Navigation/Display: `Oswald`
- Body: `Source Sans 3`

### Content
Update section content in components:
- `components/Hero.tsx`
- `components/Projects.tsx`
- `components/About.tsx`
- `components/BusinessModel.tsx`
- `components/Contact.tsx`

## 📱 Responsive Design

Breakpoints follow Tailwind defaults:
- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

## 🚀 Deployment

### Vercel (Recommended)
1. Push the repository to GitHub
2. In Vercel, click “New Project” → Import Git Repository → select `demain-pictures`
3. Use defaults:
   - Framework: Next.js
   - Build command: `next build`
   - Output: `.next`
4. Deploy

Optional: Add a custom domain (e.g., demianpictures.com) in Vercel → Project Settings → Domains.

### Other Platforms
```bash
npm run build
npm start
```
Serve the `.next` output using a Node hosting environment.

## 📧 Contact

- Email: contact@demianpictures.com

## 🔧 Development

### Available Scripts
- `npm run dev`   – Start development server
- `npm run build` – Build for production
- `npm run start` – Start production server
- `npm run lint`  – Run ESLint

## 📄 License

This project is proprietary to Demian Pictures Ltd.
