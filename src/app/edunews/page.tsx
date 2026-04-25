"use client";

import { useState } from "react";
import { eduNewsArticles } from "@/data/dummy";

export default function EduNewsPage() {
  const [selectedArticle, setSelectedArticle] = useState<
    (typeof eduNewsArticles)[0] | null
  >(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 pt-6 px-6 pb-32 md:pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📰 EduNews
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Tips dan artikel tentang kesehatan mental remaja
        </p>
      </div>

      {/* Selected Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <span className="text-5xl">{selectedArticle.image}</span>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                      {selectedArticle.category} •{" "}
                      {new Date(selectedArticle.date).toLocaleDateString(
                        "id-ID",
                      )}
                    </p>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedArticle.title}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-2xl text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {selectedArticle.content}
              </p>
              <button
                onClick={() => setSelectedArticle(null)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-2xl transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {eduNewsArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer border border-blue-100 dark:border-slate-700"
          >
            <div className="flex gap-4 mb-4">
              <span className="text-4xl">{article.image}</span>
              <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                  {article.category}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {new Date(article.date).toLocaleDateString("id-ID", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              {article.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
              {article.description}
            </p>
            <button className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 font-semibold text-sm">
              Baca Selengkapnya →
            </button>
          </div>
        ))}
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-400 to-cyan-400 dark:from-blue-600 dark:to-cyan-600 rounded-3xl p-8 text-white mt-12 max-w-4xl mx-auto shadow-lg">
        <h3 className="text-2xl font-bold mb-2">
          Ingin artikel terbaru setiap minggu?
        </h3>
        <p className="mb-6 opacity-90">
          Daftarkan email kamu untuk menerima tips dan berita kesehatan mental
          terbaru
        </p>
        <div className="flex gap-3">
          <input
            type="email"
            placeholder="Masukkan emailmu..."
            className="flex-1 px-4 py-3 rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-2xl hover:bg-gray-100 transition-colors">
            Daftar
          </button>
        </div>
      </div>
    </div>
  );
}
