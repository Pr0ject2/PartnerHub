type SearchFormProps = {
  defaultValue?: string;
  compact?: boolean;
};

export function SearchForm({ defaultValue = "", compact = false }: SearchFormProps) {
  return (
    <form
      action="/search"
      className={[
        "flex w-full items-center gap-3 rounded-full border border-[#f59d1a]/16 bg-[linear-gradient(180deg,rgba(245,157,26,0.04),rgba(255,255,255,0.025))] p-2 backdrop-blur",
        compact ? "max-w-xl" : "max-w-3xl",
      ].join(" ")}
    >
      <input
        type="search"
        name="query"
        defaultValue={defaultValue}
        placeholder="Найти партнёрку, кейс, обучение или вертикаль"
        className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/45"
      />
      <button
        type="submit"
        className="rounded-full bg-[#f59d1a] px-5 py-3 text-sm font-semibold text-[#16120d] shadow-lg shadow-[#f59d1a]/18 transition-colors hover:bg-[#ffb13d]"
      >
        Поиск
      </button>
    </form>
  );
}
