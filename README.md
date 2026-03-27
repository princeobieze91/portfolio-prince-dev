# Prince Favour Obieze - Portfolio Website

A modern, professional full-stack web development and software development portfolio built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Design**: Clean, professional UI with smooth animations and transitions
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Mode Support**: Automatic dark mode based on system preferences
- **Interactive Components**: Built with Framer Motion for engaging animations
- **TypeScript**: Fully typed for better developer experience
- **SEO Optimized**: Meta tags and semantic HTML for better search visibility
- **Performance**: Optimized images and code splitting for fast load times

## 📋 Sections

- **Hero**: Eye-catching introduction with call-to-action buttons
- **About**: Professional summary and key characteristics
- **Skills**: Comprehensive technical skills with proficiency levels
- **Projects**: Featured portfolio projects with technology stacks
- **Experience**: Professional timeline and work history
- **Contact**: Contact form and social media links

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

### Development
- **Package Manager**: npm
- **Build Tool**: Next.js Compiler
- **Code Quality**: ESLint

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory
```bash
cd prince-portfolio
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env.local` file (optional)
```bash
cp .env.local.example .env.local
```

4. Start the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
prince-portfolio/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main homepage
│   └── globals.css     # Global styles
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Skills.tsx      # Skills section
│   ├── Projects.tsx    # Projects showcase
│   ├── Experience.tsx  # Experience timeline
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer component
├── public/             # Static assets
├── styles/             # Additional styles
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 Customization

### Update Personal Information

Edit the component files in `/components` to update:

- **Hero.tsx**: Your name, title, and introduction
- **About.tsx**: Professional summary and statistics
- **Skills.tsx**: Technical skills and proficiency levels
- **Projects.tsx**: Portfolio projects with descriptions
- **Experience.tsx**: Work history and timeline
- **Contact.tsx**: Contact information and social links

### Color Scheme

Modify `tailwind.config.js` to change the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Customize primary colors
      },
      dark: {
        // Customize dark mode colors
      }
    }
  }
}
```

## 🏗️ Build & Deployment

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically on push

### Deploy to Other Platforms

The app can be deployed to any platform that supports Node.js:
- Netlify
- AWS
- Google Cloud
- DigitalOcean
- Docker

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🚀 GitHub Pages Hosting (Static)

This repository currently uses Next.js with the App Router for development. GitHub Pages serves static sites, so hosting this exact Next.js app directly on Pages isn't possible out of the box. Here are practical paths to publish a portfolio on GitHub Pages:

- Option A — Static export (recommended for Pages): Create a static site version of your portfolio and host from the docs/ folder on the main branch. Steps:
  1. Build a static version of your site (either by migrating to a static generator like Eleventy, Hugo, or by handcrafting a static index.html and assets).
  2. Place the generated static files in a new docs/ folder at repo root (docs/index.html, docs/assets, etc.).
  3. In GitHub, set Pages source to branch: main, folder: /docs.
  4. Add a .nojekyll file at the repo root to ensure static serving without Jekyll processing.
  5. Update this README with the Pages URL once published.

- Option B — Keep Next.js in a separate hosting solution (Vercel/Netlify) for dynamic features and link to it from a small static landing page on Pages.
  1. Create a minimal static landing page (docs/index.html) with a few intro sections and links to the live app.
  2. Host the Next.js app on Vercel/Netlify as a separate deployment and link to it from the landing page.

If you want, I can scaffold a minimal static landing page under docs/ and a plan to migrate content, then wire it up to Pages. Let me know which path you prefer.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Prince Favour Obieze**

- Portfolio: [Your Website]
- GitHub: [@princefavour](https://github.com/princefavour)
- LinkedIn: [Prince Favour Obieze](https://linkedin.com/in/princefavour)

## 💼 Services Offered

- Full Stack Web Development
- Frontend Development
- Backend Development
- API Design & Integration
- Database Design
- Code Review & Consulting

---

Made with ❤️ using Next.js and Tailwind CSS
