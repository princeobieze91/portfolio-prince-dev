# Portfolio Customization Guide

## 🎯 Quick Start

Your portfolio is now running at `http://localhost:3000`! Here's how to customize it with your information.

## 📝 Files to Edit

### 1. Hero Section (`components/Hero.tsx`)
Update your introduction:
- Line ~42: Your full name (Prince Favour Obieze)
- Line ~50: Your professional title
- Line ~58: Your bio/introduction paragraph
- Line ~97: Email address for contact

### 2. About Section (`components/About.tsx`)
Personalize your about section:
- Line ~47: Professional summary
- Line ~61: Years of experience
- Line ~64: Projects completed count

### 3. Skills Section (`components/Skills.tsx`)
Update your technical skills:
- Lines ~16-65: Four skill categories with proficiency levels
- Each skill has a name and level (0-100)
- Add/remove technologies as needed

### 4. Projects Section (`components/Projects.tsx`)
Showcase your actual projects:
- Lines ~9-68: Replace placeholder projects with your real work
- For each project include:
  - Title and description
  - Technologies used
  - Live URL and GitHub URL
  - Project image (use your own or update Unsplash IDs)

### 5. Experience Section (`components/Experience.tsx`)
Add your work history:
- Lines ~9-40: Replace with your actual experience
- Include role, company, period, and description
- List technologies used in each role

### 6. Contact Section (`components/Contact.tsx`)
Update contact information:
- Lines ~33-45: Your actual email, phone, location
- Lines ~47-51: Your social media profiles
- Line ~16: Form submission handler (integrate with email service)

### 7. Footer (`components/Footer.tsx`)
- Line ~46: Update copyright year if needed

## 🎨 Design Customization

### Color Scheme (`tailwind.config.js`)
Change the primary colors:
```javascript
primary: {
  500: '#3b82f6', // Change this
  600: '#2563eb', // And this
}
```

### Fonts (`app/layout.tsx`)
The portfolio uses Google Fonts:
- Inter (body text)
- Poppins (headings)

## 📧 Contact Form Integration

To make the contact form actually send emails:

### Option 1: EmailJS (Client-side)
1. Install: `npm install @emailjs/browser`
2. Sign up at [emailjs.com](https://www.emailjs.com)
3. Update `components/Contact.tsx` with EmailJS integration

### Option 2: Formspree (Easy Setup)
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Replace form handler in `components/Contact.tsx`:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const response = await fetch('YOUR_FORMSPREE_ENDPOINT', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  if (response.ok) {
    alert('Message sent successfully!');
  }
};
```

### Option 3: Resend API (Professional)
1. Sign up at [resend.com](https://resend.com)
2. Add API key to `.env.local`
3. Create API route in `app/api/contact/route.ts`

## 🖼️ Images

### Profile Image
Replace the placeholder in `components/Hero.tsx` with your photo:
```tsx
<div className="w-48 h-48 mx-auto bg-gradient-to-br from-primary-500 to-primary-700 rounded-full">
  <img src="/your-photo.jpg" alt="Prince Favour Obieze" className="w-full h-full object-cover rounded-full" />
</div>
```

### Project Images
In `components/Projects.tsx`, replace Unsplash URLs with your project screenshots:
```typescript
image: '/project-screenshot.png', // Place in public folder
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Automatic deployment on push

### Environment Variables
For production, update `.env.local` with:
- Actual API endpoints
- Email service credentials
- Social media URLs

## 📊 Adding Analytics

### Google Analytics
1. Add to `app/layout.tsx`:
```tsx
<script
  async
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
/>
```

### Vercel Analytics
Simply import in `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'
```

## 🔧 Additional Features

### Add Blog Section
Create `components/Blog.tsx` and add to `app/page.tsx`

### Add Testimonials
Create testimonials array similar to projects and display in a carousel

### Dark Mode Toggle
Add a theme switcher using next-themes package

### Resume Download
Add PDF resume to `/public` folder and link in Hero section

## 💡 Tips

1. **Keep it updated**: Regularly add new projects and skills
2. **Optimize images**: Use WebP format for better performance
3. **Test on mobile**: Ensure everything looks good on all devices
4. **SEO**: Update meta tags in `app/layout.tsx`
5. **Accessibility**: Use semantic HTML and ARIA labels

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Build Errors
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run dev
```

### TypeScript Errors
Make sure all imports are correct and types match

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

Need help? Check the README.md or reach out via the contact form!
