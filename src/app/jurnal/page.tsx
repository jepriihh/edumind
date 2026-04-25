"use client";

import { useState } from "react";
import SentimentBadge from "@/components/SentimentBadge";
import { analyzeSentiment, jurnalEntries } from "@/data/dummy";

export default function JurnalPage() {
  const [entries, setEntries] = useState(jurnalEntries);
  const [newEntry, setNewEntry] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [analysis, setAnalysis] = useState<
    "positive" | "neutral" | "negative" | null
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.trim()) return;

    const sentiment = analyzeSentiment(newEntry);
    setAnalysis(sentiment);
    setIsSubmitted(true);

    // Add to entries list
    const entry = {
      id: entries.length + 1,
      date: new Date().toISOString().split("T")[0],
      content: newEntry,
      sentiment: sentiment,
      emotion:
        sentiment === "positive"
          ? "Happy"
          : sentiment === "negative"
            ? "Sad"
            : "Neutral",
    };

    setEntries([entry, ...entries]);

    // Reset after 3 seconds
    setTimeout(() => {
      setNewEntry("");
      setIsSubmitted(false);
      setAnalysis(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-slate-900 pt-6 px-6 pb-32 md:pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          📝 Jurnal Emosiku
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ceritakan perasaanmu hari ini
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg border border-blue-100 dark:border-slate-700 mb-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="entry"
              className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3"
            >
              Tuliskan perasaanmu di sini
            </label>
            <textarea
              id="entry"
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
              placeholder="Ceritakan perasaanmu hari ini... Apa yang terjadi? Bagaimana perasaanmu?"
              className="w-full h-32 px-4 py-3 rounded-2xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitted}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-2xl transition-colors"
          >
            {isSubmitted ? "✅ Tersimpan!" : "💾 Simpan Jurnal"}
          </button>
        </form>

        {/* Analysis Result */}
        {isSubmitted && analysis && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-2xl border border-blue-200 dark:border-blue-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              📊 Analisis Sentimen:
            </p>
            <SentimentBadge sentiment={analysis} />
          </div>
        )}
      </div>

      {/* Previous Entries */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Riwayat Jurnal ({entries.length})
        </h2>
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-blue-100 dark:border-slate-700"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    📅{" "}
                    {new Date(entry.date).toLocaleDateString("id-ID", {
                      weekday: "short",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {entry.emotion}
                  </p>
                </div>
                <SentimentBadge
                  sentiment={
                    entry.sentiment as "positive" | "neutral" | "negative"
                  }
                />
              </div>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {entry.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
