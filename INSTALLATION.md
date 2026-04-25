# 🚀 Installation & Setup Guide

Panduan lengkap untuk setup dan menjalankan EduMind.

## Prerequisites

Pastikan kamu sudah install:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** atau **yarn** (biasanya included dengan Node.js)
- **Git** (optional, untuk clone repo)
- **Code Editor** seperti VS Code

Verifikasi installation:

```bash
node --version    # harus v18 atau lebih tinggi
npm --version     # harus v9 atau lebih tinggi
```

## Installation Steps

### 1. Clone atau Setup Repository

**Option A: Clone dari GitHub**

```bash
git clone https://github.com/your-username/edumind.git
cd edumind
```

**Option B: Dari folder yang sudah ada**

```bash
cd c:\Users\arsya_ppdrs3l\OneDrive\KULIAH\EduMind\edumind
```

### 2. Install Dependencies

```bash
npm install
```

Ini akan install semua packages yang dibutuhkan:

- Next.js 16.2.4
- React 19.2.4
- Tailwind CSS 4
- TypeScript 5
- ESLint

Tunggu hingga proses selesai (bisa 2-5 menit).

### 3. Jalankan Development Server

```bash
npm run dev
```

Output yang muncul:

```
▲ Next.js 16.2.4 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://192.168.x.x:3000
✓ Ready in 1379ms
```

### 4. Buka di Browser

- **Local**: [http://localhost:3000](http://localhost:3000)
- **Network**: Bisa diakses dari device lain di network yang sama

## Development Commands

### Run Development Server

```bash
npm run dev
```

Development server dengan hot reload. Ketika kamu edit file, halaman otomatis refresh.

### Build untuk Production

```bash
npm run build
```

Create optimized build untuk production. Output di folder `.next`

### Start Production Server

```bash
npm start
```

Jalankan production build (harus run `npm run build` dulu)

### Linting

```bash
npm run lint
```

Check code quality dan potential issues

## File Structure Overview

```
edumind/
├── src/
│   ├── app/              # App directory (Next.js App Router)
│   │   ├── page.tsx      # Root page (/)
│   │   ├── layout.tsx    # Root layout
│   │   ├── globals.css   # Global styles
│   │   └── [feature]/    # Feature pages
│   ├── components/       # Reusable components
│   └── data/            # Dummy data & utilities
├── public/              # Static files (images, fonts, etc)
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript config
├── tailwind.config.js   # Tailwind configuration
├── next.config.ts       # Next.js configuration
└── eslint.config.mjs    # ESLint rules
```

## Configuration Files

### `tsconfig.json`

TypeScript configuration. Key settings:

- `target: "ES2017"` - JavaScript version target
- `strict: true` - Strict type checking
- `paths: { "@/*": ["./src/*"] }` - Path alias untuk imports

### `tailwind.config.js`

Tailwind CSS configuration. Customize:

- Color scheme
- Typography
- Spacing
- Plugins

### `next.config.ts`

Next.js configuration. Bisa menambah:

- Image optimization
- API routes
- Middleware
- Environment variables

## Troubleshooting

### Port 3000 sudah digunakan

```bash
# Gunakan port berbeda
npm run dev -- -p 3001
```

### Clear Cache & Reinstall

```bash
# Delete node_modules dan package-lock
rm -r node_modules package-lock.json

# Reinstall
npm install

# Run dev
npm run dev
```

### TypeScript Errors

```bash
# Compile check
npx tsc --noEmit

# Fix issues yang bisa auto-fix
npx tsc --noEmit --noEmitOnError false
```

### Build Error

```bash
# Clean build
npm run build -- --verbose

# Check for syntax errors
npm run lint
```

## Environment Setup (Optional)

Create `.env.local` untuk local environment variables:

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=EduMind
NODE_ENV=development
```

## Docker Setup (Optional)

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build & Run Docker

```bash
# Build image
docker build -t edumind .

# Run container
docker run -p 3000:3000 edumind
```

## Production Deployment

### Deploy ke Vercel (Recommended)

1. Push code ke GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect GitHub repository
4. Click "Deploy"
5. Done! Your app is live

### Deploy ke Other Platforms

**Netlify:**

```bash
npm run build
# Upload .next folder
```

**AWS/Azure/GCP:**
Gunakan Docker image atau serverless functions

## Performance Optimization

### Build Size

```bash
npm run build
# Check .next folder size
```

### Image Optimization

Next.js optimize images otomatis. Gunakan `next/image` component.

### Code Splitting

Next.js split code otomatis per page. Optimize dengan:

```typescript
import dynamic from "next/dynamic";

const Component = dynamic(() => import("./component"));
```

## Browser Support

✅ Supported:

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## IDE Setup

### VS Code Extensions (Recommended)

- ES7+ React/Redux/React-Native Snippets
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- Prettier - Code Formatter
- ESLint

### Settings (`.vscode/settings.json`)

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "editor.formatOnSave": true
}
```

## Next Steps

1. **Explore Code** - Understand folder structure
2. **Customize Styles** - Update colors, fonts
3. **Add Features** - Create new pages/components
4. **Integration** - Connect to backend API
5. **Deploy** - Push to production

## Getting Help

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 🎨 [Tailwind Docs](https://tailwindcss.com/docs)
- ⚛️ [React Docs](https://react.dev)
- 📝 [TypeScript Docs](https://www.typescriptlang.org/docs)

## Common Issues & Solutions

| Issue               | Solution                                        |
| ------------------- | ----------------------------------------------- |
| Port already in use | Use different port: `npm run dev -- -p 3001`    |
| Module not found    | Check import path, reinstall dependencies       |
| Build error         | Check console for errors, delete `.next` folder |
| Styles not applying | Restart dev server, check class names           |
| TypeScript error    | Check types, install @types packages            |

---

**Selamat! Kamu sudah setup EduMind. Mulai develop! 🚀**

Last Updated: 2024
