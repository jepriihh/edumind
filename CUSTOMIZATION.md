# 🎨 Customization Guide

Panduan lengkap untuk customize EduMind sesuai kebutuhan Anda.

## Color Customization

### Change Primary Color

**Via Tailwind Classes (Quick)**
Find and replace in component files:

```typescript
// Find: className="bg-blue-500"
// Replace with: className="bg-purple-500"
```

**Via Tailwind Config (Recommended)**
Edit `tailwind.config.js`:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6", // Change to your color
        secondary: "#22d3ee",
      },
    },
  },
};
```

Then use in components:

```typescript
className = "bg-primary hover:bg-primary-600";
```

### Dark Mode Colors

Customize dark mode palette di `globals.css`:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0f172a; /* Change from #0a0a0a */
    --foreground: #f1f5f9; /* Change from #ededed */
  }
}
```

### Sentiment Badge Colors

Edit component `SentimentBadge.tsx`:

```typescript
const config = {
  positive: {
    bg: "bg-green-100 dark:bg-green-900", // Change colors
    text: "text-green-700 dark:text-green-200",
    label: "😊 Positif",
  },
  // ... etc
};
```

## Typography Customization

### Change Fonts

Edit `layout.tsx`:

```typescript
import { Poppins, Playfair_Display } from 'next/font/google';

const poppins = Poppins({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
});

export default function RootLayout() {
  return (
    <html lang="id" className={poppins.variable}>
      {/* ... */}
    </html>
  )
}
```

### Change Font Sizes

Edit `tailwind.config.js`:

```javascript
export default {
  theme: {
    extend: {
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
      },
    },
  },
};
```

## Layout Customization

### Modify Bottom Navigation

Edit `Navigation.tsx`:

```typescript
const navItems: NavItem[] = [
  { icon: "🏠", label: "Home", href: "/dashboard" },
  { icon: "📝", label: "Jurnal", href: "/jurnal" },
  // Add or remove items here
  { icon: "⚙️", label: "Settings", href: "/settings" },
];
```

### Change Padding/Spacing

Edit `page.tsx` files:

```typescript
// Change pb-32 (padding-bottom) to pb-48 for more spacing
<div className="pb-32 md:pb-12">
```

### Modify Card Border Radius

Find and replace in components:

```typescript
// Find: rounded-3xl
// Replace with: rounded-2xl  (smaller radius)
// Or: rounded-full (for pills)
```

## Component Customization

### Modify MoodSelector

Edit `MoodSelector.tsx` to add or change moods:

```typescript
const moods: MoodCard[] = [
  { emoji: "😊", label: "Bahagia", color: "yellow" },
  { emoji: "😐", label: "Netral", color: "gray" },
  { emoji: "😔", label: "Sedih", color: "blue" },
  // Add new mood
  { emoji: "🤗", label: "Syukur", color: "green" },
];
```

### Customize Chart

Edit `SimpleLineChart.tsx`:

```typescript
// Change gradient colors
<linearGradient id="areaGradient">
  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />  // Change color
  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
</linearGradient>

// Change line color
stroke="#3b82f6"  // Change to your color
```

### Modify FeatureCard

Edit `FeatureCard.tsx`:

```typescript
export default function FeatureCard({ icon, title, description, onClick }: FeatureCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-slate-800 rounded-3xl p-6
                 shadow-sm hover:shadow-lg transition-all  // Add transition-all
                 border border-blue-100 dark:border-slate-700
                 hover:border-blue-400 hover:scale-105"     // Add hover effects
    >
      {/* ... */}
    </div>
  );
}
```

## Data Customization

### Change Sentiment Keywords

Edit `/src/data/dummy.ts`:

```typescript
const positiveWords = [
  "senang",
  "bahagia",
  "gembira",
  "suka",
  "awesome",
  "keren", // Add more words
  "luar biasa",
  "mantap",
  "epic",
];

const negativeWords = [
  "sedih",
  "stres",
  "khawatir",
  "terrible",
  "awful", // Add more words
  "mengerikan",
  "jelek",
];
```

### Customize Chatbot Responses

Edit `/src/data/dummy.ts`:

```typescript
export const chatbotResponses = {
  stressed: [
    "Kamu sedang stres? Itu wajar. Ingin cerita?",
    // Add more stressed responses
  ],
  anxious: [
    // Add anxious responses
  ],
  // Add new response categories
  excited: ["Wow, kamu excited! Cerita dong apa yang terjadi! 🎉"],
};
```

Update chatbot.tsx untuk handle new categories:

```typescript
if (lowerMessage.includes('excited') || lowerMessage.includes('seru')) {
  return chatbotResponses.excited[...];
}
```

### Add Education Articles

Edit `/src/data/dummy.ts`:

```typescript
export const eduNewsArticles = [
  // ... existing articles
  {
    id: 5,
    title: "Manajemen Waktu untuk Siswa Sibuk",
    description: "Tips praktis atur waktu belajar dan istirahat",
    content: "Manajemen waktu adalah kunci...",
    date: "2024-01-05",
    category: "Tips",
    image: "⏰",
  },
];
```

## Page Customization

### Modify Landing Page

Edit `/src/app/page.tsx`:

```typescript
// Change heading
<h1 className="text-5xl font-bold...">EduMind Baru</h1>

// Customize features shown
<FeatureCard
  icon="🎯"  // Change emoji
  title="Fitur Baru"
  description="Deskripsi fitur baru"
/>
```

### Modify Dashboard

Edit `/src/app/dashboard/page.tsx`:

```typescript
// Change greeting message
<h1>Halo, {userName}! Selamat pagi! 🌅</h1>

// Add new widgets/cards
<FeatureCard icon="🎁" title="Rewards" description="..." />
```

### Add New Page

Create new folder:

```bash
mkdir src/app/settings
```

Create `src/app/settings/page.tsx`:

```typescript
'use client';

export default function SettingsPage() {
  return (
    <div className="min-h-screen pt-6 px-6 pb-32">
      <h1 className="text-3xl font-bold">⚙️ Settings</h1>
      {/* Content */}
    </div>
  );
}
```

Update `Navigation.tsx` to include new page:

```typescript
const navItems = [
  // ... existing items
  { icon: "⚙️", label: "Settings", href: "/settings" },
];
```

## Theme Customization

### Create Light Theme Only

Remove dark mode dari `layout.tsx`:

```typescript
// Remove: dark:bg-black dark:text-white
// Keep: bg-white text-gray-900
```

### Create Custom Theme

Create `src/theme/colors.ts`:

```typescript
export const colors = {
  primary: "#3b82f6",
  secondary: "#22d3ee",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
};
```

Use di components:

```typescript
import { colors } from '@/theme/colors';

className={`bg-[${colors.primary}]`}
```

## Animation Customization

Edit `globals.css`:

```css
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Use in components */
className="animate-[slideInRight] animate-duration-300"
```

## Performance Optimization

### Image Optimization

Replace `<img>` dengan Next.js `Image`:

```typescript
import Image from 'next/image';

<Image
  src="/logo.png"
  alt="EduMind Logo"
  width={100}
  height={100}
  priority
/>
```

### Code Splitting

Use dynamic imports untuk heavy components:

```typescript
import dynamic from 'next/dynamic';

const Chart = dynamic(() => import('@/components/SimpleLineChart'));

export default function Page() {
  return <Chart data={data} />;
}
```

### API Routes Optimization

Add caching headers:

```typescript
export async function GET(request: Request) {
  return new Response(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600",
    },
  });
}
```

## Multi-Language Support (i18n)

Install i18n package:

```bash
npm install next-i18n-router
```

Create `/src/i18n/translations.ts`:

```typescript
export const translations = {
  id: {
    "common.home": "Beranda",
    "common.journal": "Jurnal",
  },
  en: {
    "common.home": "Home",
    "common.journal": "Journal",
  },
};
```

## Accessibility Improvements

Add ARIA labels:

```typescript
<button aria-label="Buka menu" aria-expanded={isOpen}>
  Menu
</button>
```

Add skip link:

```typescript
<a href="#main-content" className="sr-only">
  Skip to main content
</a>
```

## Git Customization

Create `.gitignore`:

```
node_modules/
.next/
.env.local
.env.*.local
*.log
```

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=EduMind
NEXT_PUBLIC_VERSION=1.0.0
```

Access di components:

```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

---

## Common Customization Checklist

- [ ] Change primary color
- [ ] Update logo/branding
- [ ] Modify sentiment keywords
- [ ] Add custom articles
- [ ] Change chatbot responses
- [ ] Customize mood options
- [ ] Add new pages
- [ ] Setup environment variables
- [ ] Configure API endpoints
- [ ] Deploy to production

---

**Butuh bantuan? Lihat official docs:**

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Docs](https://react.dev)

Happy Customizing! 🚀
