"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  icon: string;
  label: string;
  href: string;
}

export default function Navigation() {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { icon: "🏠", label: "Home", href: "/dashboard" },
    { icon: "📝", label: "Jurnal", href: "/jurnal" },
    { icon: "📊", label: "Mood", href: "/mood-tracking" },
    { icon: "💬", label: "Chat", href: "/chatbot" },
    { icon: "📰", label: "News", href: "/edunews" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-blue-100 dark:border-slate-700 z-50 md:hidden">
      <div className="flex justify-around items-center h-20">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
              isActive(item.href)
                ? "text-blue-500 border-t-2 border-blue-500"
                : "text-gray-600 dark:text-gray-400 hover:text-blue-400"
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
