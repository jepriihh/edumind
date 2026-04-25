"use client";

import { FormEvent, useState } from "react";
import FeatureCard from "@/components/FeatureCard";
import SimpleLineChart from "@/components/SimpleLineChart";
import ChatBubble from "@/components/ChatBubble";

const features = [
  {
    icon: "📝",
    title: "Jurnal Harian Emosi",
    description: "Tulis perasaanmu setiap hari dan lihat pola emosimu.",
  },
  {
    icon: "📈",
    title: "Mood Tracking",
    description: "Pantau mood mingguan dan temukan tren emosional.",
  },
  {
    icon: "💬",
    title: "Chatbot Reflektif",
    description: "Berbagi cerita dengan bot empatik dan ramah.",
  },
  {
    icon: "📰",
    title: "EduNews",
    description: "Baca tips kesehatan mental khusus remaja.",
  },
];

const moodWeekData = [
  { day: "Sen", value: 72 },
  { day: "Sel", value: 68 },
  { day: "Rab", value: 75 },
  { day: "Kam", value: 70 },
  { day: "Jum", value: 66 },
  { day: "Sab", value: 74 },
  { day: "Ming", value: 78 },
];

const moodMonthData = [
  { day: "Ming 1", value: 70 },
  { day: "Ming 2", value: 74 },
  { day: "Ming 3", value: 68 },
  { day: "Ming 4", value: 72 },
];

const eduNews = [
  {
    title: "5 Cara Mengatasi Stres Saat Ujian",
    summary:
      "Strategi sederhana agar tetap tenang saat menghadapi tekanan sekolah.",
  },
  {
    title: "Kesehatan Mental untuk Remaja",
    summary: "Tips menjaga mood dan fokus selama aktifitas belajar.",
  },
];

const defaultChat = [
  {
    from: "bot",
    message:
      "Hai! Aku siap mendengarkan. Kamu ingin cerita tentang apa hari ini?",
  },
];

function analyzeSentiment(text: string) {
  const lower = text.toLowerCase();
  if (/(senang|bahagia|bangga|tenang|antusias)/.test(lower)) {
    return "Positif";
  }
  if (/(stres|sedih|tertekan|khawatir|cemas|marah)/.test(lower)) {
    return "Negatif";
  }
  return "Netral";
}

function getSentimentColor(sentiment: string) {
  if (sentiment === "Positif") return "bg-green-100 text-green-700";
  if (sentiment === "Negatif") return "bg-red-100 text-red-700";
  return "bg-yellow-100 text-yellow-700";
}

function getMoodLabel(value: number) {
  if (value >= 75) return "Stabil";
  if (value >= 70) return "Netral";
  return "Stres";
}

function getMoodColor(value: number) {
  if (value >= 75) return "bg-emerald-100 text-emerald-800";
  if (value >= 70) return "bg-amber-100 text-amber-800";
  return "bg-rose-100 text-rose-800";
}

function generateBotReply(message: string) {
  const lower = message.toLowerCase();
  if (/(stres|tertekan|kelelahan)/.test(lower)) {
    return "Sepertinya kamu sedang merasa tertekan, mau cerita lebih banyak?";
  }
  if (/(sedih|nangis|bosan)/.test(lower)) {
    return "Aku di sini untuk mendengarkan. Apa yang membuatmu sedih?";
  }
  return "Terima kasih sudah berbagi. Kalau kamu butuh saran, aku siap membantu.";
}

export default function Home() {
  const [formMode, setFormMode] = useState<"login" | "register">("login");
  const [role, setRole] = useState<"siswa" | "guru">("siswa");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [journal, setJournal] = useState("");
  const [sentiment, setSentiment] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState(defaultChat);
  const [chatText, setChatText] = useState("");

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(
      `${formMode === "login" ? "Login" : "Register"} berhasil untuk ${role} dengan email ${email}`,
    );
    setEmail("");
    setPassword("");
  };

  const handleJournalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!journal.trim()) return;
    setSentiment(analyzeSentiment(journal));
    setJournal("");
  };

  const handleSendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!chatText.trim()) return;

    const userMessage = { from: "user", message: chatText };
    const botMessage = { from: "bot", message: generateBotReply(chatText) };

    setChatHistory((current) => [...current, userMessage, botMessage]);
    setChatText("");
  };

  return (
    <div className="min-h-screen pb-28 bg-gradient-to-br from-blue-50 via-white to-cyan-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-6 pt-12">
        <header className="rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600">
                EduMind
              </p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Kenali emosimu setiap hari
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                EduMind membantu siswa SMP/SMA menulis jurnal emosi harian dan
                membantu guru BK memantau kondisi emosional siswa melalui
                dashboard analisis sentimen.
              </p>
            </div>
            <div className="grid gap-3 sm:w-[340px]">
              <a
                href="#login"
                className="rounded-3xl bg-blue-500 px-5 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-600"
              >
                Mulai Sekarang
              </a>
              <div className="rounded-3xl bg-blue-50 p-4 text-sm text-slate-700 ring-1 ring-blue-100">
                <p className="font-semibold text-slate-900">Focus Mingguan</p>
                <p className="mt-2 text-sm">
                  Jurnal, mood tracking, dan chatbot reflektif dalam satu
                  aplikasi.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section id="features" className="mt-10">
          <h2 className="text-2xl font-semibold text-slate-900">Fitur Utama</h2>
          <p className="mt-2 text-sm text-slate-600">
            Semua fitur dibuat untuk membuat pengalaman siswa dan guru BK lebih
            mudah.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </section>

        <section
          id="login"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Login & Register
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Pilih peranmu dan akses fitur EduMind dengan mudah.
              </p>
            </div>
            <div className="flex gap-2 rounded-full bg-blue-50 p-1">
              <button
                onClick={() => setFormMode("login")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${formMode === "login" ? "bg-white text-blue-600 shadow" : "text-slate-500"}`}
              >
                Login
              </button>
              <button
                onClick={() => setFormMode("register")}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${formMode === "register" ? "bg-white text-blue-600 shadow" : "text-slate-500"}`}
              >
                Register
              </button>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                placeholder="nama@domain.com"
                className="w-full rounded-3xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                placeholder="Minimal 8 karakter"
                className="w-full rounded-3xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setRole("siswa")}
                className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${role === "siswa" ? "bg-blue-500 text-white" : "bg-blue-100 text-slate-700"}`}
              >
                Siswa
              </button>
              <button
                type="button"
                onClick={() => setRole("guru")}
                className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${role === "guru" ? "bg-blue-500 text-white" : "bg-blue-100 text-slate-700"}`}
              >
                Guru BK
              </button>
            </div>
            <button
              type="submit"
              className="rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              {formMode === "login" ? "Masuk" : "Daftar"}
            </button>
          </form>
        </section>

        <section
          id="dashboard"
          className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <div className="rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md">
            <h2 className="text-2xl font-semibold text-slate-900">
              Dashboard Siswa
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Ringkas mood harian dan gerakkan aktivitas positif.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-blue-50 p-5">
                <p className="text-sm text-slate-500">Halo, Aisyah</p>
                <p className="mt-3 text-3xl font-bold text-slate-900">
                  Mood Hari Ini
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Stabil dengan skor 78
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm border border-blue-100">
                <p className="text-sm text-slate-500">Catatan</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">
                  Tetap istirahat dan jualah hobi agar lebih tenang.
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-3xl bg-slate-900/95 p-5 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-200">
                Mood Mingguan
              </p>
              <SimpleLineChart data={moodWeekData} height={210} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <button className="rounded-3xl bg-blue-500 px-4 py-4 text-sm font-semibold text-white transition hover:bg-blue-600">
                Tulis Jurnal
              </button>
              <button className="rounded-3xl bg-white border border-blue-100 px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">
                Chatbot
              </button>
              <button className="rounded-3xl bg-white border border-blue-100 px-4 py-4 text-sm font-semibold text-slate-900 transition hover:bg-blue-50">
                EduNews
              </button>
            </div>
          </div>

          <div className="space-y-4 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md">
            <div className="rounded-3xl bg-blue-50 p-5">
              <p className="text-sm text-slate-500">Streak Jurnal</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                5 Hari Berturut-turut
              </p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-5">
              <p className="text-sm text-emerald-700">Saran</p>
              <p className="mt-2 text-base font-medium text-emerald-900">
                Coba tulis satu hal positif sebelum tidur.
              </p>
            </div>
          </div>
        </section>

        <section
          id="jurnal"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Halaman Jurnal
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Tulis apa yang kamu rasakan hari ini.
              </p>
            </div>
            <span
              className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${sentiment ? getSentimentColor(sentiment) : "bg-slate-100 text-slate-600"}`}
            >
              {sentiment
                ? `Analisis: ${sentiment}`
                : "Isi jurnal untuk melihat hasil analisis"}
            </span>
          </div>

          <form onSubmit={handleJournalSubmit} className="mt-6 space-y-4">
            <textarea
              value={journal}
              onChange={(event) => setJournal(event.target.value)}
              placeholder="Ceritakan perasaanmu hari ini..."
              className="min-h-[180px] w-full rounded-3xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              className="rounded-3xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Simpan Jurnal
            </button>
          </form>
        </section>

        <section
          id="mood-tracking"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md"
        >
          <h2 className="text-2xl font-semibold text-slate-900">
            Mood Tracking
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Melihat perkembangan mood mingguan dan bulanan dengan visual
            sederhana.
          </p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl bg-slate-950/95 p-5 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-sky-200">
                Grafik Mingguan
              </p>
              <SimpleLineChart data={moodWeekData} height={180} />
            </div>
            <div className="rounded-3xl bg-blue-50 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-blue-700">
                Grafik Bulanan
              </p>
              <SimpleLineChart data={moodMonthData} height={180} />
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[78, 72, 65].map((value, index) => (
              <div
                key={index}
                className={`rounded-3xl p-4 ${getMoodColor(value)}`}
              >
                <p className="text-sm font-semibold">
                  {index === 0 ? "Stabil" : index === 1 ? "Netral" : "Stres"}
                </p>
                <p className="mt-2 text-3xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="chatbot"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md"
        >
          <h2 className="text-2xl font-semibold text-slate-900">
            Chatbot Reflektif
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Chat sederhana untuk cerita cepat dan mendapatkan respon empatik.
          </p>
          <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50 p-4">
            {chatHistory.map((item, index) => (
              <ChatBubble
                key={`${item.from}-${index}-${item.message}`}
                message={item.message}
                isBot={item.from === "bot"}
              />
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="mt-4 flex gap-3">
            <input
              value={chatText}
              onChange={(event) => setChatText(event.target.value)}
              placeholder="Ketik pesan..."
              className="flex-1 rounded-3xl border border-blue-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              className="rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Kirim
            </button>
          </form>
        </section>

        <section
          id="dashboard-guru"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md"
        >
          <h2 className="text-2xl font-semibold text-slate-900">
            Dashboard Guru BK
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Ringkasan kondisi siswa agar guru bisa segera menindaklanjuti yang
            perlu diperhatikan.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-red-50 p-5">
              <p className="text-sm text-red-700">Siswa Stres Tinggi</p>
              <p className="mt-3 text-3xl font-bold text-red-900">12</p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-5">
              <p className="text-sm text-emerald-700">Siswa Stabil</p>
              <p className="mt-3 text-3xl font-bold text-emerald-900">34</p>
            </div>
          </div>
          <div className="mt-6 rounded-3xl bg-slate-950/95 p-5 text-white">
            <p className="text-sm uppercase tracking-[0.24em] text-sky-200">
              Tren Emosi Kelas
            </p>
            <SimpleLineChart data={moodWeekData} height={180} />
          </div>
          <div className="mt-6 rounded-3xl bg-red-50 p-5 text-red-900">
            <p className="font-semibold">Alert System</p>
            <p className="mt-2 text-sm">
              Terdapat beberapa siswa dengan tanda stres tinggi. Segera lakukan
              sesi pendampingan.
            </p>
          </div>
        </section>

        <section
          id="edunews"
          className="mt-10 rounded-[32px] border border-blue-100 bg-white/90 p-6 shadow-xl shadow-blue-100/50 backdrop-blur-md"
        >
          <h2 className="text-2xl font-semibold text-slate-900">EduNews</h2>
          <p className="mt-2 text-sm text-slate-600">
            Artikel ringkas untuk mendukung kesehatan mental remaja.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {eduNews.map((news) => (
              <div
                key={news.title}
                className="rounded-3xl border border-blue-100 bg-blue-50 p-5 transition hover:shadow-lg hover:shadow-blue-100"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {news.title}
                </h3>
                <p className="mt-3 text-sm text-slate-700">{news.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-10 rounded-[32px] border border-blue-100 bg-slate-950/95 p-6 text-center text-sm text-slate-300 shadow-xl shadow-blue-100/20">
          <p>EduMind © 2024 | Platform kesehatan mental siswa SMP/SMA</p>
        </footer>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-blue-100 bg-white/95 p-3 backdrop-blur-md shadow-xl shadow-blue-100/30 sm:hidden">
        <div className="flex items-center justify-between gap-2">
          {[
            { label: "Home", href: "#features" },
            { label: "Jurnal", href: "#jurnal" },
            { label: "Mood", href: "#mood-tracking" },
            { label: "Chat", href: "#chatbot" },
            { label: "News", href: "#edunews" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex-1 rounded-3xl bg-blue-50 px-3 py-3 text-center text-[11px] font-semibold text-slate-700 transition hover:bg-blue-100"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
