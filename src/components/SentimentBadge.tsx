interface SentimentBadgeProps {
  sentiment: "positive" | "neutral" | "negative";
}

export default function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const config = {
    positive: {
      bg: "bg-green-100 dark:bg-green-900",
      text: "text-green-700 dark:text-green-200",
      label: "😊 Positif",
    },
    neutral: {
      bg: "bg-yellow-100 dark:bg-yellow-900",
      text: "text-yellow-700 dark:text-yellow-200",
      label: "😐 Netral",
    },
    negative: {
      bg: "bg-red-100 dark:bg-red-900",
      text: "text-red-700 dark:text-red-200",
      label: "😔 Negatif",
    },
  };

  const style = config[sentiment];

  return (
    <span
      className={`${style.bg} ${style.text} text-sm font-medium px-4 py-2 rounded-full`}
    >
      {style.label}
    </span>
  );
}
