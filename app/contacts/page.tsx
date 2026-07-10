import { SectionHeading, Pill } from "../components/ui";

export const metadata = {
  title: "Контакты",
  description:
    "Контакты редакции и модерации каталога партнёрок, отзывов, кейсов и обучающих материалов.",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Контакты"
          title="Связь с редакцией, модерацией и affiliate desk"
          description="Раздел нужен для доверия, ручной коммуникации по добавлению программ и прозрачной модерации отзывов."
        />
      </section>
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
          <Pill>Редакция</Pill>
          <p className="mt-4 text-xl font-semibold text-white">editor@partnerhub.local</p>
          <p className="mt-3 text-sm leading-7 text-white/58">
            Для предложений по статьям, кейсам, обучению и редакционным коллаборациям.
          </p>
        </div>
        <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
          <Pill>Модерация</Pill>
          <p className="mt-4 text-xl font-semibold text-white">reviews@partnerhub.local</p>
          <p className="mt-3 text-sm leading-7 text-white/58">
            Для проверки отзывов, замечаний по карточкам и правок по условиям программ.
          </p>
        </div>
        <div className="rounded-[30px] border border-white/10 bg-white/5 p-6">
          <Pill>Telegram</Pill>
          <p className="mt-4 text-xl font-semibold text-white">@partnerhub</p>
          <p className="mt-3 text-sm leading-7 text-white/58">
            Быстрые вопросы по размещению, обновлению списка партнёрок и медиапартнёрствам.
          </p>
        </div>
      </section>
    </div>
  );
}
