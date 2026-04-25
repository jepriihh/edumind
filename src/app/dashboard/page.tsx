"use client";

import Link from "next/link";
import { useState } from "react";
import SimpleLineChart from "@/components/SimpleLineChart";
import FeatureCard from "@/components/FeatureCard";
import { weeklyMoodData } from "@/data/dummy";

export default function DashboardSiswa() {
  const [userName] = useState("Ahmad Rizki");
  const [currentMood] = useState("bahagia");
  const [moodPercentage] = useState(85);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 pt-6 px-6 pb-32 md:pb-12">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Halo, {userName}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Mood Summary Card */}
      <div className="bg-gradient-to-br from-blue-400 to-cyan-400 dark:from-blue-600 dark:to-cyan-600 rounded-3xl p-8 text-white mb-8 shadow-lg">
        <p className="text-sm opacity-90 mb-3">Mood Harimu Hari Ini</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-5xl font-bold mb-2">😊</p>
            <p className="text-xl font-semibold capitalize">{currentMood}</p>
          </div>
          <div className="text-right">
            <p className="text-5xl font-bold">{moodPercentage}%</p>
            <p className="text-sm opacity-90">Sangat Baik!</p>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 mb-8 shadow-sm border border-blue-100 dark:border-slate-700">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          Mood Mingguan
        </h2>
        <SimpleLineChart data={weeklyMoodData} height={220} />
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
          📈 Tren mood kamu meningkat! Tetap semangat!
        </p>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Akses Cepat
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/jurnal">
            <FeatureCard
              icon="📝"
              title="Tulis Jurnal"
              description="Ekspresikan perasaanmu"
            />
          </Link>
          <Link href="/chatbot">
            <FeatureCard
              icon="💬"
              title="Chat dengan Bot"
              description="Dapatkan dukungan empatik"
            />
          </Link>
          <Link href="/mood-tracking">
            <FeatureCard
              icon="📊"
              title="Lihat Statistik"
              description="Analisis mood-mu"
            />
          </Link>
          <Link href="/edunews">
            <FeatureCard
              icon="📰"
              title="Baca Artikel"
              description="Tips kesehatan mental"
            />
          </Link>
        </div>
      </div>

      {/* Daily Tips */}
      <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-3xl p-6 shadow-sm">
        <div className="flex gap-4">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="font-semibold text-yellow-900 dark:text-yellow-200 mb-1">
              Tips Hari Ini
            </h3>
            <p className="text-sm text-yellow-800 dark:text-yellow-300">
              Ambil napas dalam-dalam setiap jam. Ini membantu menenangkan
              pikiran dan meningkatkan fokus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
