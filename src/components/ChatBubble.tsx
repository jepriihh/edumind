interface ChatBubbleProps {
  message: string;
  isBot: boolean;
}

export default function ChatBubble({ message, isBot }: ChatBubbleProps) {
  return (
    <div className={`flex ${isBot ? "justify-start" : "justify-end"} mb-4`}>
      <div
        className={`max-w-xs px-4 py-3 rounded-2xl break-words ${
          isBot
            ? "bg-blue-100 dark:bg-blue-900 text-gray-900 dark:text-white rounded-bl-none"
            : "bg-blue-500 text-white rounded-br-none"
        }`}
      >
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
}
