# 🏏 IPL 2025 Full Dataset Dashboard

A modern, fully interactive Next.js dashboard visualizing IPL 2025 data — including Orange Cap, Purple Cap, Points Table, Auction stats, and Match Schedule. Powered by Vercel Web Analytics for real-time performance tracking.

🔗 **Live App**: [Click to View](#) *(Deploy to Vercel for live demo)*

---

## 🚀 Features

- 🟠 **Orange Cap Leaderboard** - Top run scorers with interactive charts
- 🟣 **Purple Cap Leaderboard** - Top wicket takers visualization
- 📊 **Points Table** - Team standings with distribution charts
- 📅 **Match Schedule** - Complete match information and filters
- 💰 **Auction Insights** - Player auction data and analysis
- 📈 **Vercel Web Analytics** - Real-time visitor tracking and Core Web Vitals
- ⚡ **Performance Optimized** - Next.js with Server-Side Rendering
- 🎨 **Modern UI** - Tailwind CSS responsive design

---

## 📦 Tech Stack

### Frontend
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwind-css)
![Recharts](https://img.shields.io/badge/Recharts-2-FF7300)

### Analytics
![Vercel Analytics](https://img.shields.io/badge/Vercel%20Analytics-Enabled-000000?logo=vercel)

### Backend
![FastAPI](https://img.shields.io/badge/FastAPI-0.100-009688)
![Python](https://img.shields.io/badge/Python-3.9+-3776AB?logo=python)
![Pandas](https://img.shields.io/badge/Pandas-DataFrame-150458)

---

## 📋 Prerequisites

- **Node.js** 18.0 or later
- **npm** or **pnpm** or **yarn**
- **Python** 3.9+ (for backend)
- **A Vercel account** (for Web Analytics and deployment)

---

## 🛠️ How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/sayan1432/ipl2025dashboard.git
cd ipl2025dashboard
```

### 2. Install Frontend Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Set Up Backend

```bash
# Install backend dependencies
pip install -r requirements.txt

# Start the FastAPI backend (in a separate terminal)
cd backend
uvicorn main:app --reload --port 8000
```

### 4. Set Environment Variables

Create a `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🚀 Deployment to Vercel

### 1. Enable Web Analytics

1. Create a Vercel account at https://vercel.com/signup
2. Import this repository into Vercel
3. In your project dashboard, go to **Analytics** → **Enable**

### 2. Deploy

```bash
# Using Vercel CLI
vercel deploy --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

### 3. View Analytics

Once deployed, visit your Vercel dashboard to view:
- Real-time visitor count
- Page performance metrics
- Core Web Vitals (LCP, FID, CLS)
- Geographic and device data

---

## 📚 Documentation

- **[Vercel Web Analytics Setup Guide](./VERCEL_ANALYTICS_SETUP.md)** - Complete Web Analytics configuration
- **[Migration Guide](./MIGRATION_GUIDE.md)** - From Streamlit to Next.js
- **[Original Streamlit App](./frontend/Home.py)** - Legacy implementation reference

---

## 📂 Project Structure

```
ipl2025dashboard/
├── app/
│   ├── layout.tsx              # Root layout with Analytics component
│   ├── page.tsx                # Main dashboard page
│   └── globals.css             # Global Tailwind styles
├── components/
│   ├── DataTable.tsx           # Reusable data table component
│   ├── OrangeCapChart.tsx       # Runs leaderboard chart
│   ├── PurpleCapChart.tsx       # Wickets leaderboard chart
│   └── PointsTableChart.tsx     # Points distribution chart
├── backend/
│   └── main.py                 # FastAPI backend
├── data/
│   └── *.csv                   # IPL 2025 datasets
├── public/
│   └── favicon.ico
├── package.json                # Frontend dependencies
├── next.config.js              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── vercel.json                 # Vercel deployment configuration
```

---

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
```

---

## 🌐 API Endpoints (Backend)

The backend should expose the following endpoints:

```
GET  /                           # Health check
GET  /api/data/most-runs         # Orange Cap data
GET  /api/data/most-wickets      # Purple Cap data
GET  /api/data/points-table      # Points Table
GET  /api/data/players-auction   # Auction data
GET  /api/data/teams             # Teams information
GET  /api/data/schedule          # Match schedule
```

---

## 📊 Vercel Web Analytics

This application includes **Vercel Web Analytics** integration via `@vercel/analytics/next`.

### Features Tracked

- **Page Views**: Every navigation
- **Core Web Vitals**: LCP, FID, CLS
- **Performance Metrics**: Page load times
- **Custom Events**: Available for Pro/Enterprise plans

### Viewing Analytics

1. Go to your Vercel project dashboard
2. Click the **Analytics** tab
3. Explore real-time metrics and trends

**Note:** Web Analytics is automatically enabled when you deploy to Vercel.

---

## 🔄 Streamlit Legacy Version

The original Streamlit implementation is still available:

```bash
pip install -r requirements.txt
streamlit run frontend/Home.py
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🔗 Links

- **GitHub Repository**: [sayan1432/ipl2025dashboard](https://github.com/sayan1432/ipl2025dashboard)
- **Vercel Docs**: [Web Analytics](https://vercel.com/docs/analytics)
- **Next.js Documentation**: [nextjs.org](https://nextjs.org/docs)
- **Tailwind CSS**: [tailwindcss.com](https://tailwindcss.com/)

---

## ❓ Troubleshooting

### Frontend Build Fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Backend Connection Issues
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify CORS is enabled in FastAPI

### Web Analytics Not Showing
- Deploy to Vercel (Web Analytics only works on Vercel)
- Wait a few minutes for data to appear
- Check browser Network tab for `/_vercel/insights/view` requests

---

**Made with ❤️ for IPL 2025 Cricket Analytics**