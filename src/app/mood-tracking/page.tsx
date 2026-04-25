"use client";

import SimpleLineChart from "@/components/SimpleLineChart";
import MoodSelector from "@/components/MoodSelector";
import { weeklyMoodData, monthlyMoodData } from "@/data/dummy";
import { useState } from "react";

export default function MoodTrackingPage() {
  const [viewMode, setViewMode] = useState<"weekly" | "monthly">("weekly");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const getMoodEmoji = (value: number) => {
    if (value >= 70) return "😊";
    if (value >= 50) return "😐";
    return "😔";
  };

  const getMoodStatus = (value: number) => {
    if (value >= 70) return "Stabil";
    if (value >= 50) return "Netral";
    return "Perlu Perhatian";
  };

  const getMoodColor = (value: number) => {
    if (value >= 70) return "text-green-600 dark:text-green-400";
    if (value >= 50) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 pt-6 px-6 pb-32 md:pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📊 Mood Tracking
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Pantau mood-mu dan lihat pola emosionalmu
        </p>
      </div>

      {/* Mood Selector */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-blue-100 dark:border-slate-700 mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Pilih mood-mu hari ini
        </h2>
        <MoodSelector onSelect={setSelectedMood} />
        {selectedMood && (
          <p className="text-center mt-4 text-blue-600 dark:text-blue-400 font-semibold">
            ✅ Mood "{selectedMood}" dicatat!
          </p>
        )}
      </div>

      {/* View Mode Toggle */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setViewMode("weekly")}
          className={`flex-1 py-3 rounded-2xl font-semibold transition-colors ${
            viewMode === "weekly"
              ? "bg-blue-500 text-white"
              : "bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:border-blue-500"
          }`}
        >
          📅 Mingguan
        </button>
        <button
          onClick={() => setViewMode("monthly")}
          className={`flex-1 py-3 rounded-2xl font-semibold transition-colors ${
            viewMode === "monthly"
              ? "bg-blue-500 text-white"
              : "bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:border-blue-500"
          }`}
        >
          📅 Bulanan
        </button>
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-blue-100 dark:border-slate-700 mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          {viewMode === "weekly" ? "Tren Mood Mingguan" : "Tren Mood Bulanan"}
        </h2>
        <SimpleLineChart
          data={
            viewMode === "weekly"
              ? weeklyMoodData.map((d) => ({ day: d.week, value: d.value })) // Map 'week' menjadi 'day'
              : monthlyMoodData
          }
          height={220}
        />
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-green-100 dark:bg-green-900 rounded-2xl p-4 text-center">
          <p className="text-3xl mb-2">😊</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
            4
          </p>
          <p className="text-xs text-green-600 dark:text-green-400">
            Hari Bahagia
          </p>
        </div>
        <div className="bg-yellow-100 dark:bg-yellow-900 rounded-2xl p-4 text-center">
          <p className="text-3xl mb-2">😐</p>
          <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
            2
          </p>
          <p className="text-xs text-yellow-600 dark:text-yellow-400">
            Hari Netral
          </p>
        </div>
        <div className="bg-red-100 dark:bg-red-900 rounded-2xl p-4 text-center">
          <p className="text-3xl mb-2">😔</p>
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">1</p>
          <p className="text-xs text-red-600 dark:text-red-400">Hari Sedih</p>
        </div>
      </div>

      {/* Daily Details */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Detail Mingguan
        </h2>
        <div className="space-y-3">
          {weeklyMoodData.map((day, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 rounded-2xl p-4 flex items-center justify-between border border-blue-100 dark:border-slate-700"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl">{getMoodEmoji(day.value)}</span>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {day.day}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {getMoodStatus(day.value)}
                  </p>
                </div>
              </div>
              <span className={`text-2xl font-bold ${getMoodColor(day.value)}`}>
                {day.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
