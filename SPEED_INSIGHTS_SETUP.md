# Vercel Speed Insights Setup Guide

This project has been configured to use Vercel Speed Insights to monitor and track the performance metrics of the IPL 2025 Dashboard.

## What is Vercel Speed Insights?

Vercel Speed Insights provides real user monitoring (RUM) to track performance metrics like:
- Web Vitals (LCP, FID, CLS)
- Page load times
- User experience metrics

## Setup Instructions

### Prerequisites

1. A Vercel account (if you don't have one, [sign up for free](https://vercel.com/signup))
2. This project deployed on Vercel

### Step 1: Enable Speed Insights on the Vercel Dashboard

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **ipl2025dashboard** project
3. Navigate to the **Speed Insights** tab
4. Click **Enable** to activate Speed Insights for your project

> **Note:** Enabling Speed Insights will add new routes (scoped at `/_vercel/speed-insights/*`) after your next deployment.

### Step 2: Deploy Your Changes

Once Speed Insights is enabled in the dashboard, deploy your app:

```bash
vercel deploy
```

Or if your repository is connected to Vercel, simply push your changes:

```bash
git push origin main
```

### Step 3: View Your Data

After deployment:

1. Wait for users to visit your site (Speed Insights collects real user data)
2. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
3. Select your project
4. Click the **Speed Insights** tab to view performance metrics

## Implementation Details

The Speed Insights script has been integrated into the Streamlit application using Streamlit's `st.markdown()` with `unsafe_allow_html=True`.

**File Modified:**
- `frontend/Home.py` - Added Vercel Speed Insights script snippet

The script will automatically track:
- Page performance metrics
- Core Web Vitals
- User interaction data

## How It Works

The Speed Insights tracking script:
1. Collects real user monitoring (RUM) data from your visitors
2. Sends anonymized performance data to Vercel's servers
3. Aggregates the data for visualization in your dashboard
4. Respects user privacy as per Vercel's privacy standards

## Data Privacy

Vercel Speed Insights is designed with privacy in mind:
- User data is anonymized
- No personally identifiable information (PII) is collected
- Compliant with GDPR and other privacy regulations

For more information about privacy and compliance, see [Vercel Speed Insights Privacy Policy](https://vercel.com/docs/speed-insights/privacy-policy).

## Next Steps

- Monitor your performance metrics regularly
- Use the insights to identify and fix performance bottlenecks
- Learn more about [using Speed Insights](https://vercel.com/docs/speed-insights/using-speed-insights)
- Explore [Web Vitals metrics](https://vercel.com/docs/speed-insights/metrics)

## Support

For troubleshooting and more information, visit the [Speed Insights Documentation](https://vercel.com/docs/speed-insights/troubleshooting).
