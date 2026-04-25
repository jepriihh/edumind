interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  onClick?: () => void;
}

export default function FeatureCard({
  icon,
  title,
  description,
  onClick,
}: FeatureCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer border border-blue-100 dark:border-slate-700"
    >
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
