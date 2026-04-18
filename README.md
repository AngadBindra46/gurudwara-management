# 🕉️ Gurudwara Management System

A modern, comprehensive web application for managing Gurudwara operations, including events, donations, volunteer coordination, notifications, and live streaming.

Built for **Gurudwara Shaheed Akali Baba Phoola Singh Ji** with love and dedication.

---

## ✨ Features

### 📅 Event Management
- Create and manage events (Kirtan, Path, Smagam, Langar, Classes)
- Event calendar with date/time scheduling
- Online event registration for attendees
- Track registrations and attendance
- Email confirmations to registrants

### 💝 Donation System
- Multiple donation categories (General, Langar, Construction, Events)
- Integrated payment gateways:
  - Razorpay/Instamojo (for India)
  - PayPal (international)
- Donation tracking and reporting
- Automatic receipt generation
- Anonymous donation option
- Real-time donation statistics

### 👥 Volunteer Management
- Volunteer registration with skills and availability
- Task assignment and scheduling
- Volunteer coordination dashboard
- Track volunteer hours and contributions
- Communication tools for volunteers

### 📧 Notification System
- Email notifications for events and announcements
- SMS notifications (via Twilio)
- Bulk messaging capabilities
- Scheduled notifications
- Event reminders

### 📺 Live Streaming
- YouTube Live API integration
- Daily program streaming
- Recorded program archives
- Live viewer count

### 📊 Admin Dashboard
- Real-time analytics and statistics
- Donation trends and reports
- Event management interface
- Volunteer coordination
- User management
- System status monitoring

### 🔐 Security Features
- Supabase authentication
- Row-level security (RLS) policies
- Secure payment processing
- Role-based access control (Admin, Volunteer, Member)

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Payments**: Razorpay, PayPal
- **Email**: Resend
- **SMS**: Twilio (optional)
- **Deployment**: Vercel (recommended)
- **Live Streaming**: YouTube Data API

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Payment gateway accounts

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd gurudwara-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys and configuration in `.env.local`

4. **Set up Supabase database**
   - Create a Supabase project
   - Run the SQL in `supabase_schema.sql` in the Supabase SQL Editor

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Visit [http://localhost:3000](http://localhost:3000)

For detailed setup instructions, see [SETUP.md](./SETUP.md)

---

## 📁 Project Structure

```
gurudwara-management/
├── app/                      # Next.js app directory
│   ├── (public)/            # Public-facing pages
│   │   ├── events/          # Events listing and details
│   │   ├── donations/       # Donation interface
│   │   ├── volunteers/      # Volunteer registration
│   │   └── about/           # About page
│   ├── (dashboard)/         # Admin dashboard
│   │   └── admin/           # Admin pages
│   ├── api/                 # API routes
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── ui/                  # UI components (buttons, cards, etc.)
│   ├── layout/              # Layout components (header, footer)
│   ├── events/              # Event-specific components
│   ├── donations/           # Donation components
│   └── volunteers/          # Volunteer components
├── lib/                     # Utility functions and libraries
│   ├── supabase/            # Supabase client configuration
│   └── utils/               # Helper functions
├── types/                   # TypeScript type definitions
├── public/                  # Static assets
├── supabase_schema.sql      # Database schema
├── SETUP.md                 # Detailed setup guide
└── README.md                # This file
```

---

## 🎨 Customization

### Branding
- Update logo in `public/` directory
- Modify colors in `tailwind.config.js`
- Change site metadata in `app/layout.tsx`

### Content
- Edit homepage in `app/page.tsx`
- Update About page in `app/(public)/about/page.tsx`
- Modify daily schedule in homepage
- Update footer information

### Environment Variables
Update `.env.local` with your Gurudwara's information:
```
NEXT_PUBLIC_GURUDWARA_NAME="Your Gurudwara Name"
NEXT_PUBLIC_GURUDWARA_ADDRESS="Your Address"
NEXT_PUBLIC_GURUDWARA_PHONE="+1234567890"
NEXT_PUBLIC_GURUDWARA_EMAIL="info@yourgurudwara.org"
```

---

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

---

## 📝 Environment Variables

See `.env.example` for all required environment variables. Key variables include:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Razorpay public key
- `NEXT_PUBLIC_PAYPAL_CLIENT_ID` - PayPal client ID
- `RESEND_API_KEY` - Email service API key
- `YOUTUBE_API_KEY` - YouTube Data API key

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

Detailed deployment instructions in [SETUP.md](./SETUP.md)

### Other Platforms

This is a standard Next.js application and can be deployed to:
- Netlify
- Railway
- AWS Amplify
- Self-hosted VPS

---

## 🔒 Security

- All sensitive data is encrypted
- Payment processing via trusted gateways
- Row-level security on database
- Environment variables for secrets
- Regular security updates

---

## 📱 Features Roadmap

### Coming Soon
- [ ] Mobile app (React Native)
- [ ] Multi-language support (Punjabi, Hindi, English)
- [ ] Advanced analytics and reports
- [ ] Inventory management for langar
- [ ] Booking system for events
- [ ] Member directory
- [ ] SMS notifications integration
- [ ] Push notifications
- [ ] QR code check-in for events
- [ ] Automated receipts via email

---

## 🤝 Contributing

This project is built for the Gurudwara community. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is open source and available for use by any Gurudwara or religious institution.

---

## 🙏 Acknowledgments

- Built with dedication to serve the Sikh community
- Inspired by the teachings of the Sikh Gurus
- Thanks to all open-source contributors

---

## 📞 Support

For questions or issues:
- Review the [SETUP.md](./SETUP.md) guide
- Check Next.js documentation
- Check Supabase documentation
- Reach out to the development team

---

**ੴ Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh! 🙏**

---

Made with ❤️ for the Sangat
