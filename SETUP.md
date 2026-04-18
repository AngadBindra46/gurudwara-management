# Gurudwara Management System - Setup Guide

Welcome! This guide will help you set up and deploy the Gurudwara Management System.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [Supabase Configuration](#supabase-configuration)
4. [Payment Gateway Setup](#payment-gateway-setup)
5. [Email & SMS Setup](#email--sms-setup)
6. [YouTube Live Streaming Setup](#youtube-live-streaming-setup)
7. [Deployment to Vercel](#deployment-to-vercel)

---

## Prerequisites

Before you begin, make sure you have:

- Node.js 18+ installed ([download here](https://nodejs.org/))
- A Supabase account ([sign up free](https://supabase.com))
- A Vercel account for deployment ([sign up free](https://vercel.com))
- Payment gateway accounts (Razorpay/Instamojo and/or PayPal)

---

## Local Development Setup

### 1. Install Dependencies

```bash
cd gurudwara-management
npm install
```

### 2. Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration. We'll fill these in the next sections.

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your application.

---

## Supabase Configuration

### Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Create a new organization (if you don't have one)
4. Create a new project
   - Choose a project name (e.g., "gurudwara-management")
   - Set a strong database password
   - Select a region close to your location
5. Wait for the project to be created (takes 1-2 minutes)

### Step 2: Get API Keys

1. In your Supabase project dashboard, go to **Settings** > **API**
2. Copy the following values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`

Add these to your `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Step 3: Run Database Schema

1. In your Supabase project, go to **SQL Editor**
2. Copy the contents of `supabase_schema.sql`
3. Paste it into the SQL Editor
4. Click "Run" to execute the SQL

This will create all necessary tables, policies, and sample data.

### Step 4: Configure Authentication

1. Go to **Authentication** > **Providers**
2. Enable **Email** provider
3. Configure email templates (optional but recommended)

---

## Payment Gateway Setup

### Option 1: Razorpay (Recommended for India)

1. Sign up at [https://razorpay.com](https://razorpay.com)
2. Go to **Settings** > **API Keys**
3. Generate API keys for test mode
4. Add to `.env.local`:

```
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your-secret-key
```

5. For production, generate live keys and update

### Option 2: PayPal

1. Sign up at [https://developer.paypal.com](https://developer.paypal.com)
2. Create an app in the Developer Dashboard
3. Get your Client ID and Secret
4. Add to `.env.local`:

```
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your-client-id
PAYPAL_CLIENT_SECRET=your-secret
NEXT_PUBLIC_PAYPAL_MODE=sandbox
```

5. For production, change mode to `live`

---

## Email & SMS Setup

### Email (Resend - Recommended)

1. Sign up at [https://resend.com](https://resend.com)
2. Get your API key
3. Add to `.env.local`:

```
RESEND_API_KEY=re_xxxxx
```

4. Verify your domain (for production)

### SMS (Twilio - Optional)

1. Sign up at [https://twilio.com](https://twilio.com)
2. Get phone number, Account SID, and Auth Token
3. Add to `.env.local`:

```
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=your-token
TWILIO_PHONE_NUMBER=+1234567890
```

---

## YouTube Live Streaming Setup

### Step 1: Get YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable **YouTube Data API v3**
4. Create credentials (API Key)
5. Get your YouTube Channel ID from [YouTube Studio](https://studio.youtube.com)

### Step 2: Add to Environment

```
YOUTUBE_API_KEY=your-api-key
YOUTUBE_CHANNEL_ID=your-channel-id
```

---

## Deployment to Vercel

### Step 1: Push to GitHub

1. Create a new GitHub repository
2. Push your code:

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/gurudwara-management.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
5. Add all environment variables from `.env.local`
6. Click "Deploy"

### Step 3: Configure Custom Domain (Optional)

1. In Vercel project settings, go to **Domains**
2. Add your custom domain
3. Update DNS records as instructed

---

## Site Configuration

Update these environment variables with your Gurudwara's information:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GURUDWARA_NAME=Gurudwara Shaheed Akali Baba Phoola Singh Ji
NEXT_PUBLIC_GURUDWARA_ADDRESS=Your Full Address Here
NEXT_PUBLIC_GURUDWARA_PHONE=+1234567890
NEXT_PUBLIC_GURUDWARA_EMAIL=info@yourgurudwara.org
```

---

## Creating Your First Admin User

1. Visit your site and sign up with your email
2. Go to Supabase Dashboard > **Table Editor** > **users**
3. Find your user record and change `role` from `member` to `admin`
4. Log out and log back in
5. You now have admin access!

---

## Testing the Application

1. **Events**: Create a test event in admin dashboard
2. **Donations**: Make a test donation (use test card numbers)
3. **Volunteers**: Register as a volunteer
4. **Notifications**: Send a test email to yourself

---

## Common Issues & Troubleshooting

### Issue: "Unauthorized" errors

- Check that your Supabase API keys are correct
- Verify RLS policies are set up correctly
- Make sure you've run the schema SQL

### Issue: Payment not working

- Verify payment gateway keys are correct
- Check that you're using test mode keys for testing
- Look at browser console for errors

### Issue: Emails not sending

- Verify Resend API key is correct
- Check that sender email is verified
- Look at Resend dashboard for delivery logs

---

## Next Steps

- Customize the design and colors to match your Gurudwara's branding
- Add your logo and images
- Update the About page with your specific information
- Set up regular backups of your Supabase database
- Configure Google Analytics (optional)
- Set up error monitoring with Sentry (optional)

---

## Getting Help

- Check the `README.md` for feature overview
- Review Next.js documentation: [https://nextjs.org/docs](https://nextjs.org/docs)
- Supabase documentation: [https://supabase.com/docs](https://supabase.com/docs)

---

## Security Reminders

- Never commit `.env.local` to Git
- Use strong passwords for all services
- Enable 2FA on all accounts
- Regularly update dependencies
- Monitor your Supabase project for unusual activity
- Use production/live keys only in production

---

Congratulations! Your Gurudwara Management System is now set up and ready to serve your community! 🙏
