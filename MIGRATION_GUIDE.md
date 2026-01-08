# Migration Guide: From Streamlit to Next.js

This guide documents the migration of the IPL 2025 Dashboard from Streamlit to Next.js with Vercel Web Analytics support.

## Overview

The original Streamlit application has been converted to a modern Next.js application for better performance, scalability, and integration with Vercel Web Analytics.

## Architecture

### Previous Architecture (Streamlit)

```
frontend/Home.py (Streamlit app)
  ├── Loads CSV data directly
  ├── Creates charts with Matplotlib
  └── Renders interactive UI with Streamlit widgets
```

### New Architecture (Next.js)

```
app/
├── layout.tsx (Root layout with Analytics)
├── page.tsx (Main dashboard page)
└── globals.css (Global styles with Tailwind)

components/
├── DataTable.tsx (Reusable data table)
├── OrangeCapChart.tsx (Runs leaderboard)
├── PurpleCapChart.tsx (Wickets leaderboard)
└── PointsTableChart.tsx (Points distribution)

backend/
└── main.py (FastAPI backend - unchanged)

data/
└── *.csv (Original CSV files - unchanged)
```

## Key Changes

### 1. Frontend Framework
- **Before**: Streamlit (Python-based, server-side rendering)
- **After**: Next.js (React-based, hybrid rendering with SSR/SSG)

### 2. Data Fetching
- **Before**: Direct CSV file loading in Python
- **After**: CSV data served via FastAPI backend API, consumed by Next.js frontend

**Updated backend (`backend/main.py`) should expose endpoints like:**

```python
@app.get("/api/data/most-runs")
async def get_most_runs():
    df = pd.read_csv("data/orangecap.csv", encoding="ISO-8859-1")
    return df.to_dict(orient="records")

@app.get("/api/data/most-wickets")
async def get_most_wickets():
    df = pd.read_csv("data/purplecap.csv", encoding="ISO-8859-1")
    return df.to_dict(orient="records")
```

### 3. Styling
- **Before**: Streamlit default styling
- **After**: Tailwind CSS for responsive, modern design

### 4. Charts
- **Before**: Matplotlib for static charts
- **After**: Recharts for interactive, performant charts

### 5. Analytics
- **Before**: None (Streamlit Cloud basic stats only)
- **After**: Vercel Web Analytics with Core Web Vitals tracking

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This installs all dependencies including:
- `next`: Next.js framework
- `react`: React library
- `@vercel/analytics`: Web Analytics package
- `recharts`: Charts library
- `tailwindcss`: CSS framework

### 2. Update Backend API

Update `backend/main.py` to expose data endpoints:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

app = FastAPI()

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/data/most-runs")
async def get_most_runs():
    df = pd.read_csv("data/orangecap.csv", encoding="ISO-8859-1")
    return df.to_dict(orient="records")

# ... other endpoints
```

### 3. Environment Configuration

Create `.env.local` for local development:

```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

For Vercel deployment, set the environment variable in your Vercel dashboard.

### 4. Development

Run both the backend and frontend:

**Terminal 1 - Backend:**
```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Visit `http://localhost:3000` in your browser.

### 5. Build and Deploy

**Local build:**
```bash
npm run build
npm start
```

**Deploy to Vercel:**
```bash
vercel deploy
```

## Data Flow

```
CSV Files (data/*.csv)
    ↓
Backend API (FastAPI)
    ↓
Frontend (Next.js) ← Vercel Web Analytics
    ↓
Browser
```

## Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8000` |

## Performance Improvements

1. **Faster Load Times**: Next.js with SSR/SSG vs Streamlit's on-demand rendering
2. **Better SEO**: Server-side rendering for better search engine indexing
3. **Improved Charts**: Recharts (JavaScript-based) vs Matplotlib (static PNG)
4. **Analytics Tracking**: Real-time performance monitoring with Web Vitals

## Backward Compatibility

The original Streamlit app is preserved at:
- `frontend/Home.py`
- `requirements.txt`

You can still run the Streamlit version if needed:
```bash
streamlit run frontend/Home.py
```

## Troubleshooting

### "API connection refused"
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify CORS is enabled in FastAPI

### "Charts not rendering"
- Check browser console for errors
- Ensure Recharts dependency is installed
- Verify data is being returned from API

### "Build fails"
- Clear `.next` directory: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version: `npm --version` and `node --version`

## Next Steps

1. Update backend to expose all data endpoints
2. Connect frontend components to actual data
3. Deploy to Vercel
4. Enable Web Analytics in Vercel dashboard
5. Monitor analytics in the dashboard

For questions or issues, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Web Analytics Docs](https://vercel.com/docs/analytics)
- [Recharts Documentation](https://recharts.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
