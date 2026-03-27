# Contact Form Email Setup Guide

## ✅ What's Been Built

A complete backend flow for your portfolio contact form that sends beautiful email notifications to **princeobieze91@gmail.com** whenever someone submits the form.

### Features:
- ✉️ Real-time email delivery via Resend API
- 🎨 Beautiful HTML email templates
- ✅ Form validation (client & server-side)
- ⏳ Loading states with spinner animation
- ✔️ Success/error notifications
- 📧 Reply-to functionality (you can directly reply to emails)

---

## 🔧 Step-by-Step Setup

### Step 1: Get Your Free Resend API Key

1. Go to [https://resend.com](https://resend.com)
2. Click **"Sign Up"** (it's free!)
3. Create an account with your email or GitHub
4. Verify your email address
5. Go to **[API Keys](https://resend.com/api-keys)**
6. Click **"Create API Key"**
7. Name it something like "Portfolio Contact Form"
8. Copy the API key (starts with `re_`)

### Step 2: Configure Environment Variables

1. Open `.env.local` in your project
2. Replace `your_resend_api_key_here` with your actual Resend API key:

```env
RESEND_API_KEY=re_your_actual_key_here
```

3. Save the file

### Step 3: Restart Development Server

If your dev server is running, stop it (`Ctrl+C`) and restart:

```bash
npm run dev
```

### Step 4: Test the Contact Form

1. Navigate to your portfolio (http://localhost:3000)
2. Scroll to the Contact section
3. Fill out the form:
   - Name: Your name
   - Email: Your email
   - Subject: Test Message
   - Message: This is a test
4. Click "Send Message"
5. Check your email inbox at **princeobieze91@gmail.com**

You should receive a beautifully formatted email notification!

---

## 📦 How It Works

### Frontend Flow:
1. User fills out contact form
2. Form data is validated
3. Data sent to `/api/contact` endpoint
4. Loading spinner shows while sending
5. Success/error message displayed

### Backend Flow:
1. API receives form submission
2. Validates all required fields
3. Validates email format
4. Sends email via Resend API
5. Returns success/error response

### Email You'll Receive:
- **To:** princeobieze91@gmail.com
- **From:** Portfolio Contact Form
- **Subject:** New Contact Form Submission: {subject}
- **Content:** Beautifully formatted HTML with all form data
- **Reply-To:** Sender's email (so you can respond directly)

---

## 🚀 Deploying to Netlify

When you deploy to Netlify, you need to add the environment variable there too:

### Option 1: Netlify Dashboard
1. Go to your site on Netlify
2. Click **"Environment variables"**
3. Click **"Add a variable"**
4. Add:
   - Key: `RESEND_API_KEY`
   - Value: `re_your_actual_key_here`
5. Click **"Save"**
6. Redeploy the site

### Option 2: Netlify CLI
```bash
netlify env:set RESEND_API_KEY re_your_actual_key_here
```

---

## 🎯 Customization Options

### Change Recipient Email
Edit `app/api/contact/route.ts`:
```typescript
to: ['your-new-email@gmail.com'], // Change this
```

### Customize Email Template
Edit the HTML in `app/api/contact/route.ts` - modify the template to match your brand.

### Add More Fields
1. Add new input fields in `Contact.tsx`
2. Update validation in `route.ts`
3. Add new fields to the email template

---

## 🔒 Security Features

- ✅ All fields are required
- ✅ Email format validation
- ✅ Server-side validation
- ✅ Error handling
- ✅ No sensitive data exposed

---

## 📊 Resend Free Tier Limits

- **100 emails/day** (plenty for a portfolio)
- **3,000 emails/month**
- Free forever for small projects
- Upgrade if needed

---

## 🐛 Troubleshooting

### "Failed to send message"
- Check that `RESEND_API_KEY` is set correctly in `.env.local`
- Make sure the API key starts with `re_`
- Restart the dev server after adding the key

### Not receiving emails
- Check spam folder
- Verify your Resend account is verified
- Check Resend dashboard for delivery status

### Form stuck on "Sending..."
- Open browser console (F12) to see errors
- Check if API route exists at `/api/contact`
- Verify Resend API key is valid

---

## 📞 Support

Need help? 
- Resend Docs: https://resend.com/docs
- Resend Support: support@resend.com

---

**🎉 You're all set!** Your contact form now has a complete backend flow with email notifications!
