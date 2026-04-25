# 📖 EduMind - User Guide

Panduan lengkap untuk menggunakan aplikasi EduMind.

## 🎯 Untuk Siswa

### Getting Started

#### 1. Login atau Daftar

- Buka aplikasi di halaman login
- Pilih role: **👨‍🎓 Siswa** atau **👩‍🏫 Guru BK**
- Jika baru, klik "Daftar sekarang" untuk membuat akun
- Atau klik "Akses Demo" untuk mencoba tanpa register

#### 2. Dashboard Personal

Setelah login, kamu akan melihat dashboard dengan:

- **Greeting** - Salam personal dengan tanggal hari ini
- **Mood Summary** - Card besar menampilkan mood-mu hari ini dengan persentase
- **Weekly Mood Chart** - Grafik tren mood mingguan
- **Daily Tips** - Tips kesehatan mental yang berguna
- **Quick Actions** - Tombol cepat ke fitur-fitur utama

### Fitur-Fitur Utama

#### 📝 Jurnal Emosi

**Cara Menulis Jurnal:**

1. Klik menu "Jurnal" di bottom navigation atau tombol "Tulis Jurnal" di dashboard
2. Klik textarea dan tulis perasaanmu
3. Gunakan placeholder text sebagai panduan: "Ceritakan perasaanmu hari ini..."
4. Klik tombol "Simpan Jurnal"

**Apa yang terjadi setelah submit:**

- AI akan menganalisis sentimen tulisanmu
- Hasil analisis ditampilkan sebagai badge:
  - 😊 **Positif** - Sentimen positif dominan
  - 😐 **Netral** - Balance antara positif dan negatif
  - 😔 **Negatif** - Sentimen negatif dominan
- Jurnal akan disimpan di riwayat

**Riwayat Jurnal:**

- Semua jurnal sebelumnya ditampilkan di bawah form
- Setiap entry menunjukkan:
  - Tanggal
  - Emosi yang terdeteksi
  - Badge sentimen
  - Teks lengkap jurnal

#### 😊 Mood Tracking

**Cara Menggunakan:**

1. Klik menu "Mood" atau tombol "Lihat Statistik" di dashboard
2. Pilih mood-mu hari ini dari 5 pilihan emoji
3. Lihat grafik tren dalam view mingguan atau bulanan

**Visualisasi Data:**

- **Weekly View** - 7 hari terakhir dengan detail harian
- **Monthly View** - 4 minggu terakhir dengan trend
- **Color Indicators:**
  - Hijau = 😊 Stabil & Bahagia (70%+)
  - Kuning = 😐 Netral (50-70%)
  - Merah = 😔 Perlu Perhatian (<50%)

**Statistics Summary:**

- Total hari bahagia, netral, dan sedih minggu ini
- Persentase mood untuk setiap hari
- Rekomendasi berdasarkan tren

#### 💬 Chatbot Reflektif

**Cara Chat:**

1. Klik menu "Chat" atau tombol "Chat dengan Bot"
2. Ketik pesan atau pertanyaan
3. Klik tombol "Kirim"
4. Bot akan merespons dengan jawaban yang empati

**Fitur Bot:**

- **Smart Responses** - Bot memberikan respons berbeda berdasarkan sentimen pesan
  - Jika kamu sedih → Respons supportif untuk kesedihan
  - Jika kamu cemas → Respons untuk anxiety
  - Jika kamu bahagia → Respons untuk celebrate
- **Empathetic** - Setiap respons dirancang untuk supportif dan tidak menghakimi
- **Typing Indicator** - Animated dots menunjukkan bot sedang "berpikir"

**Tips:**

- Gunakan bahasa natural dan santai
- Ceritakan perasaan dan apa yang mengganggu pikiran
- Bot siap mendengarkan tanpa judgement

#### 📰 EduNews

**Cara Membaca:**

1. Klik menu "News" atau tombol "Baca Artikel"
2. Lihat list artikel dalam card format
3. Klik artikel untuk membaca full content

**Konten Artikel:**

- Tips mengatasi stres
- Kesehatan mental remaja
- Self-care dan wellness
- Tips belajar yang sehat
- Hubungan sosial yang positif

**Fitur:**

- Filter by category (Tips, Edukasi)
- Tanggal publikasi
- Artikel modal dengan full content
- Newsletter subscription

---

## 👨‍🏫 Untuk Guru BK

### Akses Dashboard Guru

#### 1. Login Sebagai Guru BK

- Di halaman login, pilih role: **👩‍🏫 Guru BK**
- Login dengan credentials guru
- Kamu akan diarahkan ke Dashboard Guru BK

### Dashboard Guru BK

#### Summary Cards

Informasi ringkas tentang kelas:

- **👥 Total Siswa** - Jumlah siswa dalam kelas
- **😊 Bahagia** - Siswa dengan mood positif
- **😐 Netral** - Siswa dengan mood netral
- **😔 Stres** - Siswa dengan indikasi stres

**Warna Card:**

- Hijau untuk siswa bahagia
- Kuning untuk siswa netral
- Merah untuk siswa stres

#### 📈 Tren Emosi Kelas

**Grafik Tren Mingguan:**

- Menampilkan persentase well-being kelas per hari
- Membantu identify pola (misalnya: stress lebih tinggi hari Jumat)
- Useful untuk planning intervention

**Interpretasi:**

- Trend naik = Kelas semakin stable
- Trend turun = Ada indikasi stres meningkat, perlu intervensi
- Flat = Status quo, monitor terus

#### ⚠️ At-Risk Alert System

**Siswa yang Memerlukan Perhatian:**

- Sistem otomatis mendeteksi siswa dengan risk level
- Ditampilkan dalam alert box merah di top dashboard

**Risk Levels:**

- 🔴 **Tinggi** - Siswa menunjukkan indikasi stres signifikan
- 🟡 **Sedang** - Siswa perlu monitoring lebih ketat

**Detail Siswa At-Risk:**

1. Klik siswa untuk expand detail
2. Lihat informasi:
   - Nama & Email
   - Last mood recorded
   - Rekomendasi aksi (BK intervention, personal counseling, dll)
3. Tombol Quick Action:
   - 📞 **Hubungi** - Call student untuk check-in
   - ✅ **Catat** - Document interaction untuk records

#### 📊 Analisis Mendalam

**Untuk Each Student:**

- Mood history
- Journal sentiment analysis
- Trend change over time
- Correlation dengan events/dates

**Usage:**

- Identify students yang secara konsisten negative
- Spot sudden mood changes (might indicate crisis)
- Track effectiveness of interventions

#### 💡 Resources Section

**Helpful Resources:**

- 📄 Laporan kesehatan mental kelas (download)
- 📚 Panduan konseling remaja
- 🔔 Notifikasi untuk kasus mendesak

---

## 🎨 UI/UX Tips

### Navigation

- Bottom navigation bar di mobile untuk akses cepat ke semua fitur
- Hover effects pada buttons dan cards
- Loading states dengan animated dots

### Colors & Meaning

- **Blue** - Primary color, positive/main actions
- **Green** - Positive sentiment, good mood
- **Yellow** - Neutral/warning
- **Red** - Negative sentiment, high risk

### Accessibility

- Large touch targets (min 44px) untuk mobile
- High contrast text
- Clear visual hierarchy
- No color-only dependency (icons + colors)

### Mobile vs Desktop

- **Mobile:** Bottom navigation, full-width cards
- **Desktop:** Sidebar (future), wider layouts, more data density

---

## 🔐 Privacy & Data

### Your Privacy

- Data jurnal kamu adalah privat
- Hanya guru BK yang bisa lihat aggregated data
- Personal journal entries hanya bisa dilihat oleh user sendiri

### Data Security

- Password di-hash dan encrypted
- SSL/TLS untuk komunikasi
- Regular backups

---

## 🆘 Troubleshooting

### Halaman tidak load

- Refresh browser (Ctrl+R atau Cmd+R)
- Clear browser cache
- Check internet connection

### Data tidak tersimpan

- Pastikan klik tombol "Simpan" atau "Kirim"
- Wait for success message
- Refresh untuk verify

### Chatbot tidak respond

- Check internet connection
- Refresh halaman
- Bot response might take 1-2 seconds

### Forgot password

- Click "Lupa Password?" di login page
- Enter email untuk reset link
- Follow email instructions

---

## 💡 Best Practices

### Untuk Siswa

✅ Write journal regularly (daily for best results)
✅ Be honest in your entries
✅ Use mood tracking consistently
✅ Read educational articles
✅ Chat dengan bot tentang challenges

❌ Don't ignore warning signs
❌ Jangan hide true feelings
❌ Jangan skip professional help jika perlu
❌ Jangan compare mood-mu dengan orang lain

### Untuk Guru BK

✅ Monitor dashboard regularly (daily or weekly)
✅ Follow up on at-risk students promptly
✅ Document all interactions
✅ Use data to inform interventions
✅ Share positive trends dengan students

❌ Jangan ignore red flags
❌ Jangan delay intervention
❌ Jangan share student data without consent
❌ Jangan over-interpret single data points

---

## 📞 Support

- **Bug Reports** - Open issue di GitHub
- **Feature Requests** - Submit di discussion
- **Emergency** - Hubungi professional counselor/psychologist

---

**Ingat: EduMind adalah tool untuk awareness dan support, bukan replacement untuk professional mental health treatment.**

Jika kamu atau seseorang yang kamu kenal sedang mengalami mental health crisis:

- 📞 Hubungi professional counselor
- 🏥 Kunjungi health center
- 💙 Reach out to trusted adult

---

Last Updated: 2024
EduMind © 2024
