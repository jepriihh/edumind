# 🧠 EduMind - Platform Kesehatan Mental Siswa

Selamat datang di **EduMind**, aplikasi web modern yang dirancang untuk membantu siswa SMP dan SMA memahami dan mengelola kesehatan mental mereka dengan lebih baik. Platform ini juga memberikan tools bagi guru BK untuk memantau kesejahteraan emosional siswa mereka.

## 🎯 Fitur Utama

### Untuk Siswa

- **📝 Jurnal Emosi Harian** - Tulis perasaanmu setiap hari dengan analisis sentimen otomatis
- **😊 Mood Tracking** - Pantau mood-mu dalam view mingguan dan bulanan dengan grafik interaktif
- **💬 Chatbot Reflektif** - Berbicara dengan bot yang empati dan memberikan respon mendukung
- **📰 EduNews** - Akses artikel dan tips kesehatan mental yang relevan untuk remaja
- **📊 Dashboard Personal** - Ringkasan kesehatan mental dengan insights yang meaningful

### Untuk Guru BK

- **👥 Dashboard Monitoring** - Lihat status kesehatan mental seluruh siswa dalam satu dashboard
- **⚠️ Alert System** - Identifikasi siswa yang memerlukan perhatian khusus
- **📈 Analytics Kelas** - Analisis tren emosi kelas dan pattern kesejahteraan
- **🔴 At-Risk Detection** - Sistem peringatan otomatis untuk siswa dengan indikasi stres tinggi

## 🏗️ Struktur Proyek

```
edumind/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Landing Page
│   │   ├── layout.tsx               # Root Layout dengan Navigation
│   │   ├── globals.css              # Global Styles
│   │   ├── login/
│   │   │   └── page.tsx            # Login Page
│   │   ├── register/
│   │   │   └── page.tsx            # Register Page
│   │   ├── dashboard/
│   │   │   └── page.tsx            # Dashboard Siswa
│   │   ├── jurnal/
│   │   │   └── page.tsx            # Jurnal Emosi
│   │   ├── mood-tracking/
│   │   │   └── page.tsx            # Mood Tracking
│   │   ├── chatbot/
│   │   │   └── page.tsx            # Chatbot Reflektif
│   │   ├── edunews/
│   │   │   └── page.tsx            # EduNews
│   │   └── dashboard-guru/
│   │       └── page.tsx            # Dashboard Guru BK
│   ├── components/
│   │   ├── Navigation.tsx           # Bottom Navigation
│   │   ├── MoodSelector.tsx         # Mood Selection Component
│   │   ├── SimpleLineChart.tsx      # Chart Component
│   │   ├── ChatBubble.tsx          # Chat Message Component
│   │   ├── FeatureCard.tsx         # Reusable Feature Card
│   │   ├── SentimentBadge.tsx      # Sentiment Display
│   │   ├── Button.tsx              # Reusable Button
│   │   └── StatCard.tsx            # Statistics Card
│   └── data/
│       └── dummy.ts                # Dummy Data & Sentiment Analyzer
├── public/                          # Static Assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.ts
```

## 🎨 Design System

### Color Palette

- **Primary**: Blue-500 (#3b82f6)
- **Secondary**: Cyan-400 (#22d3ee)
- **Background**: Gradient dari blue-50 ke cyan-50
- **Dark Mode**: Slate colors

### Typography

- **Font Family**: System sans-serif
- **Headings**: Bold weight (600-700)
- **Body**: Regular weight (400)

### Components

- **Border Radius**: 2xl (1rem) untuk card, 3xl (1.5rem) untuk major sections
- **Shadows**: Soft shadows dengan opacity rendah
- **Spacing**: Consistent padding/margin dengan scale 4px

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

```bash
# Clone atau navigate ke project directory
cd edumind

# Install dependencies
npm install

# Run development server
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### Build untuk Production

```bash
# Build
npm run build

# Start production server
npm start
```

## 📱 Responsif Design

Website ini dioptimalkan untuk mobile-first experience:

- **Mobile**: Full responsive dengan bottom navigation
- **Tablet**: Adaptive layout
- **Desktop**: Enhanced UX dengan additional features

## 🔄 Navigasi

### Bottom Navigation (Mobile)

- 🏠 **Home** - Dashboard Siswa
- 📝 **Jurnal** - Tulis Jurnal Emosi
- 📊 **Mood** - Tracking Mood
- 💬 **Chat** - Chatbot Reflektif
- 📰 **News** - EduNews & Artikel

### Main Pages

- `/` - Landing Page
- `/login` - Login
- `/register` - Register
- `/dashboard` - Dashboard Siswa
- `/jurnal` - Halaman Jurnal
- `/mood-tracking` - Mood Tracking
- `/chatbot` - Chatbot
- `/edunews` - EduNews
- `/dashboard-guru` - Dashboard Guru BK

## 🤖 Sentiment Analysis

### Cara Kerja

Engine analisis sentimen EduMind menganalisis teks jurnal menggunakan keyword matching:

- **Positive**: Kata-kata positif seperti "senang", "bahagia", "hebat"
- **Negative**: Kata-kata negatif seperti "sedih", "stres", "marah"
- **Neutral**: Tidak ada dominasi kata positif atau negatif

### Database Sentiment

Keyword list tersimpan di `/src/data/dummy.ts` dan dapat dikustomisasi.

## 💡 Fitur Khusus

### Mood Tracking dengan Visualisasi

- Line chart interaktif untuk tren mood
- Indikator warna untuk sentiment
- Statistik harian dan mingguan

### Chatbot Cerdas

- Respons berbeda berdasarkan sentimen input
- Empati dan mendukung dalam setiap interaksi
- Database respons yang dapat diperluas

### Analisis Kelas (Guru BK)

- Overview kesehatan mental kelas secara agregat
- Identifikasi siswa at-risk dengan sistem alert
- Tracking tren kesejahteraan mingguan

## 🔐 Security & Privacy

Catatan: Ini adalah demo aplikasi dengan dummy data. Untuk production:

- Implementasikan authentication yang aman
- Encrypt data sensitif
- Gunakan database yang secure
- Implement GDPR compliance untuk data siswa

## 🧪 Demo Access

Akses demo tanpa register:

- Email: Tidak diperlukan
- Password: Tidak diperlukan
- Klik "Akses Demo" di login page

## 📚 Tech Stack

- **Framework**: Next.js 16.2.4
- **React**: 19.2.4
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript 5
- **Bundler**: Turbopack

## 🔧 Customization

### Mengubah Warna

Edit `globals.css` atau konfigurasi Tailwind di `tailwind.config.js`

### Menambah Fitur

1. Buat komponen baru di `/src/components`
2. Buat page baru di `/src/app/[folder]/page.tsx`
3. Update dummy data di `/src/data/dummy.ts` jika perlu

### Mengubah Keyword Sentiment

Edit array `positiveWords` dan `negativeWords` di `/src/data/dummy.ts`

## 📊 Data Dummy

Semua data adalah dummy dan reset setiap kali refresh:

- Student profiles
- Journal entries
- Mood tracking data
- Articles
- Chatbot responses

Untuk persistent data, integrasi dengan backend API.

## 🐛 Known Issues & Future Improvements

- [ ] Backend integration untuk persistent data
- [ ] Real-time notifications
- [ ] User authentication system
- [ ] Export data/reports
- [ ] Multi-language support
- [ ] Voice journal entries
- [ ] Integration dengan counselor booking
- [ ] Parent portal

## 📄 License

Proyek ini dibuat untuk tujuan educational. Silakan gunakan dan modifikasi sesuai kebutuhan.

## 🙋 Support & Feedback

Untuk pertanyaan atau saran, silakan buat issue atau hubungi tim development.

---

**Dibuat dengan 💙 untuk mendukung kesehatan mental siswa Indonesia**

EduMind © 2024 - Kesehatan Mental adalah Investasi
