interface StatCardProps {
  label: string;
  value: string | number;
  emoji: string;
  color?: "blue" | "green" | "yellow" | "red";
}

export default function StatCard({
  label,
  value,
  emoji,
  color = "blue",
}: StatCardProps) {
  const bgColor = {
    blue: "bg-blue-100 dark:bg-blue-900",
    green: "bg-green-100 dark:bg-green-900",
    yellow: "bg-yellow-100 dark:bg-yellow-900",
    red: "bg-red-100 dark:bg-red-900",
  };

  const borderColor = {
    blue: "border-blue-200 dark:border-blue-700",
    green: "border-green-200 dark:border-green-700",
    yellow: "border-yellow-200 dark:border-yellow-700",
    red: "border-red-200 dark:border-red-700",
  };

  const textColor = {
    blue: "text-blue-700 dark:text-blue-300",
    green: "text-green-700 dark:text-green-300",
    yellow: "text-yellow-700 dark:text-yellow-300",
    red: "text-red-700 dark:text-red-300",
  };

  return (
    <div
      className={`${bgColor[color]} ${borderColor[color]} border rounded-2xl p-4 text-center`}
    >
      <p className="text-3xl mb-2">{emoji}</p>
      <p className={`text-2xl font-bold ${textColor[color]}`}>{value}</p>
      <p className={`text-xs ${textColor[color]} opacity-75`}>{label}</p>
    </div>
  );
}
