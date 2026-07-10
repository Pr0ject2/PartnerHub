import { SectionHeading } from "../components/ui";
import { getFaqItems } from "@/lib/site-queries";

export const metadata = {
  title: "FAQ",
  description:
    "Часто задаваемые вопросы о партнёрках, структуре сайта, индексации, отзывах и добавлении нового контента.",
};

export default function FaqPage() {
  const faq = getFaqItems();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Ответы на ключевые вопросы пользователя и владельца сайта"
          description="Чёткий FAQ помогает и посетителю, и поисковым системам: он структурирует доверительные сигналы и снимает возражения."
        />
      </section>
      <div className="grid gap-4">
        {faq.map((item) => (
          <article key={item.question} className="rounded-[30px] border border-white/10 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold text-white">{item.question}</h2>
            <p className="mt-4 text-sm leading-8 text-white/62">{item.answer}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
