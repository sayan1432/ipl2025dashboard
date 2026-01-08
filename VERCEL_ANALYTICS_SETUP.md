# Vercel Web Analytics Setup

This project has been configured with **Vercel Web Analytics** to track visitor engagement and page performance metrics.

## How Vercel Web Analytics is Integrated

The `@vercel/analytics` package has been integrated into the application. Here's what was done:

### 1. Package Installation

The `@vercel/analytics` package is included in `package.json`:

```json
"@vercel/analytics": "^1.4.0"
```

### 2. Analytics Component

The `Analytics` component is imported and used in the root layout (`app/layout.tsx`):

```tsx
import { Analytics } from '@vercel/analytics/next';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

This component:
- Automatically tracks page views
- Monitors Core Web Vitals (LCP, FID, CLS)
- Captures visitor interactions
- Sends data to Vercel Analytics servers

## Enabling Web Analytics on Vercel

To enable Web Analytics for your deployed application:

### Prerequisites

- A Vercel account (create one at https://vercel.com/signup if needed)
- Your project imported into Vercel (via Git integration)
- The Vercel CLI installed (optional, for local testing)

### Steps to Enable

1. **Deploy to Vercel** (if not already deployed):
   ```bash
   vercel deploy
   ```

2. **Enable in Vercel Dashboard**:
   - Go to https://vercel.com/dashboard
   - Select your project
   - Click the **Analytics** tab
   - Click **Enable** to activate Web Analytics

3. **After enabling**:
   - New routes (`/_vercel/insights/*`) will be added after your next deployment
   - The Analytics component will automatically start collecting data
   - You should see a Fetch/XHR request to `/_vercel/insights/view` in your browser's Network tab

## Features Tracked

Vercel Web Analytics automatically tracks:

- **Page Views**: Every page navigation
- **Core Web Vitals**:
  - LCP (Largest Contentful Paint)
  - FID (First Input Delay)
  - CLS (Cumulative Layout Shift)
- **Navigation Timing**: Page load duration
- **Custom Events**: You can add additional tracking as needed

## Viewing Analytics Data

Once enabled and your app has received visitors:

1. Navigate to your Vercel Dashboard
2. Select your project
3. Click the **Analytics** tab
4. Explore various metrics including:
   - Real-time visitor count
   - Top pages
   - Web Vitals performance
   - Geographic distribution of visitors
   - Device and browser information

## Custom Events (Pro/Enterprise)

For Pro and Enterprise plan users, you can track custom events:

```tsx
import { track } from '@vercel/analytics';

// Track a custom event
track('button_click', {
  button_name: 'submit',
  page_location: window.location.href,
});
```

## Privacy and Compliance

Vercel Web Analytics is:
- **Privacy-focused**: Doesn't use cookies by default
- **GDPR compliant**: Follows privacy regulations
- **Anonymous**: Doesn't track personal identifying information

See [Vercel Privacy Policy](https://vercel.com/privacy) for more details.

## Troubleshooting

### Analytics data not showing

1. **Wait for data**: It may take a few minutes to appear in the dashboard
2. **Check deployment**: Ensure your app is deployed to Vercel
3. **Verify requests**: Check browser Network tab for `/_vercel/insights/view` requests
4. **Clear cache**: Try incognito mode or clear browser cache
5. **Check console**: Look for any errors in the browser console

### Missing `_vercel/insights` routes

This is automatically added after deployment. Try redeploying:

```bash
vercel deploy --prod
```

## Next Steps

- Explore advanced filtering in the Analytics dashboard
- Set up custom events for important user actions
- Monitor Core Web Vitals for performance optimization
- Review geographic and device data to understand your audience

For more information, see the [Vercel Web Analytics Documentation](https://vercel.com/docs/analytics).
