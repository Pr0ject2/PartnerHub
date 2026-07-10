import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090909]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-3 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.32em] text-[#c9a45c]">
            PartnerHub
          </p>
          <h2 className="text-2xl text-white">
            Каталог партнёрок и affiliate-media для трафика, монетизации и масштабирования.
          </h2>
          <p className="max-w-lg text-sm leading-7 text-white/62">
            На сайте собраны партнёрки, кейсы, обучение, сервисы, новости и редакционные
            материалы по affiliate marketing в единой структуре.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-white">Разделы</p>
          <div className="flex flex-col gap-2 text-sm text-white/62">
            <Link href="/offers">Партнёрки</Link>
            <Link href="/media">Статьи</Link>
            <Link href="/services">Сервисы</Link>
            <Link href="/news">Новости</Link>
            <Link href="/cases">Кейсы заработка</Link>
            <Link href="/academy">Обучение</Link>
          </div>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-white">Контакты</p>
          <div className="text-sm leading-7 text-white/62">
            <p>editor@partnerhub.local</p>
            <p>Telegram: @partnerhub</p>
            <p>Публикация отзывов, материалов и партнёрок проходит после модерации.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
