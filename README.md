# Life & Finance Dashboard

A complete financial management and pilates teaching tracker for you and Keeana.

## Features

- 📊 **Dashboard** - Overview of income, expenses, and pending payments
- 🧘‍♀️ **Pilates Tracker** - Track Keeana's teaching hours, classes, and sync with Google Calendar
- 💰 **Bruno Cashing** - Monthly invoicing system and payment tracking
- 📱 **Mobile Optimized** - Works perfectly on iPhone
- 💾 **Local Storage** - All data saves to your phone, works offline

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Opens at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

### 4. Deploy to Vercel

1. Push to GitHub:
```bash
git add .
git commit -m "Initial setup"
git push origin main
```

2. Go to **vercel.com**
3. Click "Add New" → "Project"
4. Import your GitHub repo
5. Click Deploy
6. Share the URL with Keeana!

## How to Use

### Dashboard
- See your monthly income (€4,500)
- Check Keeana's teaching hours for the month
- View pending payments from Bruno

### Pilates Tracker
- Click **+** or **-** to adjust hours and classes per week
- Automatically calculates total hours and estimated income
- Click **"Add to Google Calendar"** to sync with Google Calendar
- Toggle months Active/Inactive

### Bruno Cashing
- Track monthly invoicing
- Click **"Invoice Sent"** when Keeana sends invoice
- Click **"Payment Received"** when money arrives
- See summary of pending, invoiced, and cashed amounts

## Data Storage

✅ All data saves to your browser's local storage
✅ Works completely offline
✅ No server, no login required
✅ Private - nothing sent anywhere

## Tech Stack

- React 18
- Vite
- Tailwind CSS (via utility classes)
- Lucide React (icons)

## Deployment Checklist

- [ ] `npm install` works
- [ ] `npm run dev` opens app
- [ ] Data persists (add expense, refresh, it's still there)
- [ ] Pilates tracker +/- buttons work
- [ ] Bruno cashing toggles work
- [ ] Google Calendar opens when clicked
- [ ] GitHub repo up to date
- [ ] Vercel deployment successful
- [ ] Share URL with Keeana

## Support

Need help? Check the code in `src/App.jsx` for any customizations.

---

**Made for you and Keeana. Happy tracking! 🚀**
