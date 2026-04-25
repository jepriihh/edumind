interface MoodCard {
  emoji: string;
  label: string;
  color: string;
}

interface MoodSelectorProps {
  onSelect: (mood: string) => void;
}

export default function MoodSelector({ onSelect }: MoodSelectorProps) {
  const moods: MoodCard[] = [
    { emoji: "😊", label: "Bahagia", color: "yellow" },
    { emoji: "😐", label: "Netral", color: "gray" },
    { emoji: "😔", label: "Sedih", color: "blue" },
    { emoji: "😰", label: "Cemas", color: "orange" },
    { emoji: "😠", label: "Marah", color: "red" },
  ];

  return (
    <div className="grid grid-cols-5 gap-3">
      {moods.map((mood) => (
        <button
          key={mood.label}
          onClick={() => onSelect(mood.label)}
          className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
        >
          <span className="text-4xl">{mood.emoji}</span>
          <span className="text-xs text-gray-600 dark:text-gray-400 text-center">
            {mood.label}
          </span>
        </button>
      ))}
    </div>
  );
}
