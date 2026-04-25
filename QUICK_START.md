# 📋 Quick Start Guide

Mulai dengan EduMind dalam 5 menit! ⚡

## ⚡ Super Quick Start

```bash
# 1. Navigate to project
cd c:\Users\arsya_ppdrs3l\OneDrive\KULIAH\EduMind\edumind

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# Go to http://localhost:3000
```

Selesai! 🎉 Aplikasi sudah running.

## 🗺️ Map of Features

| Feature           | URL               | Icon | Type    |
| ----------------- | ----------------- | ---- | ------- |
| Landing Page      | `/`               | 🎯   | Public  |
| Login             | `/login`          | 🔑   | Auth    |
| Register          | `/register`       | ✍️   | Auth    |
| Dashboard Siswa   | `/dashboard`      | 🏠   | Student |
| Jurnal Emosi      | `/jurnal`         | 📝   | Student |
| Mood Tracking     | `/mood-tracking`  | 📊   | Student |
| Chatbot           | `/chatbot`        | 💬   | Student |
| EduNews           | `/edunews`        | 📰   | Public  |
| Dashboard Guru BK | `/dashboard-guru` | 👨‍🏫   | Teacher |

## 🎯 Try Key Features

### Test Sentiment Analysis

1. Go to `/jurnal`
2. Write: "Aku sangat bahagia hari ini!"
3. Click "Simpan Jurnal"
4. See sentiment badge: **😊 Positif**

### Test Chatbot

1. Go to `/chatbot`
2. Type: "Aku sedang stres banget"
3. Bot responds with empathy
4. Continue conversation

### Test Mood Tracking

1. Go to `/mood-tracking`
2. Click mood emoji
3. Toggle between weekly/monthly view
4. See analytics

### Check Guru Dashboard

1. Go to `/login`
2. Select **👩‍🏫 Guru BK**
3. Click "Akses Demo"
4. See class analytics & at-risk students

## 📁 Key Files to Know

**Pages:**

- `src/app/page.tsx` - Landing page
- `src/app/dashboard/page.tsx` - Student dashboard
- `src/app/jurnal/page.tsx` - Journal feature

**Components:**

- `src/components/Navigation.tsx` - Bottom nav
- `src/components/SimpleLineChart.tsx` - Chart library
- `src/components/MoodSelector.tsx` - Mood picker

**Data:**

- `src/data/dummy.ts` - All dummy data & sentiment analyzer

**Styling:**

- `src/app/globals.css` - Global styles
- `tailwind.config.js` - Tailwind config

## 🎨 Instant Customizations

### Change App Title

Edit `src/app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "MyApp - Kesehatan Mental", // ← Change this
  description: "...",
};
```

### Change Primary Color

In any component, find:

```typescript
className = "bg-blue-500";
```

Replace with:

```typescript
className = "bg-purple-500"; // or any Tailwind color
```

### Add Sentiment Keyword

Edit `src/data/dummy.ts`:

```typescript
const positiveWords = [
  "senang",
  "bahagia",
  "awesome", // ← Add more
];
```

### Add Chatbot Response

Edit `src/data/dummy.ts`:

```typescript
export const chatbotResponses = {
  stressed: [
    "Stres adalah normal...",
    "Ikuti teknik breathing...", // ← Add more
  ],
};
```

## 🔧 Common Quick Fixes

### Port already in use?

```bash
npm run dev -- -p 3001  # Use port 3001
```

### Styles not applying?

```bash
# Restart dev server (Ctrl+C then npm run dev)
# Clear cache: Delete .next folder
```

### TypeScript error?

```bash
# Most will auto-fix on save
# Check file has 'use client' at top if using hooks
```

## 📊 Data Structure

### User Data

```typescript
{
  id: 1,
  name: 'Ahmad Rizki',
  email: 'ahmad@email.com',
  role: 'siswa',  // or 'guru'
  mood: 'happy',
  moodPercentage: 85,
}
```

### Journal Entry

```typescript
{
  id: 1,
  date: '2024-01-15',
  content: '...',
  sentiment: 'positive',  // positive, neutral, negative
  emotion: 'Happy',
}
```

### Mood Data

```typescript
[
  { day: "Sen", value: 65, sentiment: "neutral" },
  { day: "Sel", value: 72, sentiment: "positive" },
  // ...
];
```

## 🧪 Test Scenarios

### As Student

1. ✅ Login & see dashboard
2. ✅ Write journal entry
3. ✅ Check mood tracker
4. ✅ Chat with bot
5. ✅ Read articles

### As Teacher (Guru BK)

1. ✅ Login as guru
2. ✅ See student stats
3. ✅ Identify at-risk students
4. ✅ Check class trends
5. ✅ View student details

## 🚀 Next Steps

**After running app:**

1. ✅ Explore all pages
2. ✅ Test all features
3. ✅ Read CUSTOMIZATION.md for changes
4. ✅ Read README_EDUMIND.md for deep dive
5. ✅ Integrate with backend API
6. ✅ Deploy to Vercel/Netlify

## 📚 Documentation Files

| File                | Purpose                |
| ------------------- | ---------------------- |
| `README_EDUMIND.md` | Full project overview  |
| `USER_GUIDE.md`     | How to use the app     |
| `INSTALLATION.md`   | Setup & deployment     |
| `CUSTOMIZATION.md`  | How to modify features |
| `QUICK_START.md`    | This file!             |

## 🔗 Useful Links

**Development:**

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 🎨 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- ⚛️ [React Docs](https://react.dev)
- 🔤 [TypeScript Docs](https://www.typescriptlang.org/docs)

**Deployment:**

- 🚀 [Vercel](https://vercel.com) - Recommended
- 🌐 [Netlify](https://netlify.com)
- ☁️ [AWS Amplify](https://aws.amazon.com/amplify)

**Tools:**

- 🎨 [Tailwind Play](https://play.tailwindcss.com)
- 🖼️ [Figma](https://figma.com)
- 📐 [Excalidraw](https://excalidraw.com) - UI mockups

## 💡 Tips & Tricks

- 🔥 Press Ctrl+Shift+P in VS Code for command palette
- 🎯 Use Tailwind IntelliSense extension for faster coding
- ⚡ Ctrl+Shift+I for device emulation in browser
- 📱 Test responsive design with DevTools device mode
- 🐛 Use React DevTools extension for debugging

## 🆘 Quick Troubleshooting

| Problem                    | Solution                         |
| -------------------------- | -------------------------------- |
| "Module not found"         | Run `npm install` again          |
| "Port 3000 already in use" | `npm run dev -- -p 3001`         |
| "Styles not loading"       | Restart dev server               |
| "TypeScript errors"        | Check if file has `'use client'` |
| "Hot reload not working"   | Refresh browser (F5)             |

## 🎓 Learning Path

### Beginner

1. Read this Quick Start
2. Explore pages & components
3. Try modifying text/colors
4. Read USER_GUIDE.md

### Intermediate

1. Modify sentiment keywords
2. Add new pages
3. Create custom components
4. Read CUSTOMIZATION.md

### Advanced

1. Connect to backend API
2. Add authentication
3. Setup database
4. Deploy to production
5. Implement advanced features

## 🎉 You're Ready!

Open `http://localhost:3000` and start exploring!

Questions? Check:

- Documentation files (README, GUIDES)
- Code comments in component files
- Next.js & React official docs

Happy coding! 💙

---

**EduMind © 2024**  
_Kesehatan Mental adalah Investasi_
