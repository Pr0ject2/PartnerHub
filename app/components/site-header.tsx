import Link from "next/link";

import { SearchForm } from "./search-form";

const navItems = [
  { href: "/offers", label: "Партнёрки" },
  { href: "/media", label: "Статьи" },
  { href: "/services", label: "Сервисы" },
  { href: "/news", label: "Новости" },
  { href: "/cases", label: "Кейсы" },
  { href: "/academy", label: "Обучение" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacts", label: "Контакты" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a0a0b]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 items-center overflow-hidden rounded-2xl border border-[#c9a45c]/25 bg-[#141416] shadow-lg shadow-black/20">
              <div className="flex h-full items-center px-3 text-sm font-extrabold tracking-tight text-white">
                Part
              </div>
              <div className="flex h-full items-center bg-[#f59d1a] px-2.5 text-sm font-extrabold tracking-tight text-[#17120d]">
                Hub
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-[#c9a45c]">
                Партнёрские программы и обзоры
              </p>
              <p className="text-lg font-semibold text-white">PartnerHub</p>
            </div>
          </Link>
          <SearchForm compact />
        </div>
        <nav>
          <ul className="flex flex-wrap items-center gap-2 text-sm text-white/72">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-full px-4 py-2 transition-colors hover:bg-white/8 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
