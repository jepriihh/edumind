"use client";

import Link from "next/link";
import { useState } from "react";
import SimpleLineChart from "@/components/SimpleLineChart";
import { classAnalysisData } from "@/data/dummy";

interface StudentRiskItem {
  id: number;
  name: string;
  riskLevel: string;
  lastMood: string;
  email: string;
}

export default function DashboardGuru() {
  const [expandedStudent, setExpandedStudent] = useState<number | null>(null);

  const getRiskColor = (level: string) => {
    if (level === "high")
      return "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200";
    return "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200";
  };

  const getRiskBadge = (level: string) => {
    if (level === "high") return "🔴 Tinggi";
    return "🟡 Sedang";
  };

  const convertDataForChart = (
    data: Array<{ day: string; percentage: number }>,
  ) => {
    return data.map((item) => ({
      day: item.day,
      value: item.percentage,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 pt-6 px-6 pb-32 md:pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          👨‍🏫 Dashboard Guru BK
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Pantau kesehatan mental siswa kelas Anda
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 text-center border border-blue-100 dark:border-slate-700 shadow-sm">
          <p className="text-3xl mb-2">👥</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {classAnalysisData.totalStudents}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Total Siswa
          </p>
        </div>
        <div className="bg-green-100 dark:bg-green-900 rounded-2xl p-4 text-center border border-green-200 dark:border-green-700">
          <p className="text-3xl mb-2">😊</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">
            {classAnalysisData.happyStudents}
          </p>
          <p className="text-xs text-green-600 dark:text-green-400">Bahagia</p>
        </div>
        <div className="bg-yellow-100 dark:bg-yellow-900 rounded-2xl p-4 text-center border border-yellow-200 dark:border-yellow-700">
          <p className="text-3xl mb-2">😐</p>
          <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
            {classAnalysisData.neutralStudents}
          </p>
          <p className="text-xs text-yellow-600 dark:text-yellow-400">Netral</p>
        </div>
        <div className="bg-red-100 dark:bg-red-900 rounded-2xl p-4 text-center border border-red-200 dark:border-red-700">
          <p className="text-3xl mb-2">😔</p>
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">
            {classAnalysisData.stressedStudents}
          </p>
          <p className="text-xs text-red-600 dark:text-red-400">Stres</p>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-blue-100 dark:border-slate-700 mb-8">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          📈 Tren Emosi Kelas Mingguan
        </h2>
        <SimpleLineChart
          data={convertDataForChart(classAnalysisData.trends)}
          height={220}
        />
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
          Tren menunjukkan peningkatan kesejahteraan siswa sepanjang minggu
        </p>
      </div>

      {/* At Risk Students - Alert */}
      <div className="bg-red-50 dark:bg-red-900 border-l-4 border-red-500 rounded-3xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <span className="text-3xl">⚠️</span>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-red-900 dark:text-red-200 mb-2">
              Siswa yang Memerlukan Perhatian
            </h3>
            <p className="text-sm text-red-800 dark:text-red-300 mb-4">
              {classAnalysisData.atRiskStudents.length} siswa menunjukkan
              tanda-tanda yang perlu diperhatikan
            </p>
          </div>
        </div>
      </div>

      {/* At Risk Students Details */}
      <div className="mb-12">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          📋 Detail Siswa Berisiko
        </h2>
        <div className="space-y-3">
          {classAnalysisData.atRiskStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedStudent(
                    expandedStudent === student.id ? null : student.id,
                  )
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1 text-left">
                  <span className="text-3xl">
                    {student.riskLevel === "high" ? "🔴" : "🟡"}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {student.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Mood terakhir: {student.lastMood}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(
                      student.riskLevel,
                    )}`}
                  >
                    {getRiskBadge(student.riskLevel)}
                  </span>
                  <p className="text-xl ml-4">
                    {expandedStudent === student.id ? "▼" : "▶"}
                  </p>
                </div>
              </button>

              {/* Expanded Details */}
              {expandedStudent === student.id && (
                <div className="px-6 py-4 bg-gray-50 dark:bg-slate-700 border-t border-gray-200 dark:border-slate-600">
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        📧 Email
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white">
                        {student.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                        💭 Rekomendasi
                      </p>
                      <p className="text-sm text-gray-900 dark:text-white">
                        {student.riskLevel === "high"
                          ? "Segera lakukan follow-up dan ciptakan sesi konseling pribadi"
                          : "Pantau perkembangan dan berikan dukungan tambahan"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl text-sm transition-colors">
                      📞 Hubungi
                    </button>
                    <button className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl text-sm transition-colors">
                      ✅ Catat
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Resources Section */}
      <div className="bg-blue-50 dark:bg-blue-900 rounded-3xl p-6 border border-blue-200 dark:border-blue-700">
        <h3 className="text-lg font-bold text-blue-900 dark:text-blue-200 mb-4">
          💡 Sumber Daya Guru
        </h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-300">
          <li className="flex items-start gap-2">
            <span>📄</span>
            <span>Download laporan kesehatan mental kelas</span>
          </li>
          <li className="flex items-start gap-2">
            <span>📚</span>
            <span>Akses panduan konseling remaja</span>
          </li>
          <li className="flex items-start gap-2">
            <span>🔔</span>
            <span>Aktifkan notifikasi untuk kasus mendesak</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
