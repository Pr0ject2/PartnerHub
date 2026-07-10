import Link from "next/link";

import { SearchForm } from "../components/search-form";
import { Pill, SectionHeading } from "../components/ui";
import { searchSite } from "@/lib/site-queries";

export const metadata = {
  title: "Поиск по сайту",
  description:
    "Поиск по партнёркам, кейсам, гайдам и вертикалям сайта по партнёрскому маркетингу.",
};

type SearchParams = {
  query?: string | string[];
};

function readQuery(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = readQuery(params.query).trim();
  const results = searchSite(query);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Поиск"
          title="Найти партнёрки, кейсы и обучающие материалы"
          description="Поисковая строка помогает пользователю быстро перейти в нужную вертикаль, а сайту добавляет ещё один очевидный сценарий навигации."
        />
        <div className="mt-6">
          <SearchForm defaultValue={query} />
        </div>
      </section>
      <section className="grid gap-4">
        {query ? (
          results.length ? (
            results.map((result) => (
              <Link
                key={`${result.type}-${result.href}`}
                href={result.href}
                className="rounded-[28px] border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center gap-3">
                  <Pill>{result.type}</Pill>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-white">{result.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/58">{result.excerpt}</p>
              </Link>
            ))
          ) : (
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm leading-7 text-white/58">
              По запросу <span className="text-white">{query}</span> ничего не найдено. Попробуй
              название программы, вертикаль, тип модели выплат или источник трафика.
            </div>
          )
        ) : (
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm leading-7 text-white/58">
            Введи запрос в строку поиска: например, <span className="text-white">гемблинг</span>,
            <span className="text-white"> revshare</span>, <span className="text-white">crypto</span>
            или название конкретной партнёрки.
          </div>
        )}
      </section>
    </div>
  );
}
