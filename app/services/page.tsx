import { SectionHeading, Pill } from "../components/ui";
import { getServiceCategories, getUtilityIdeas } from "@/lib/media-queries";

export const metadata = {
  title: "Сервисы",
  description:
    "Подборка сервисных категорий для партнёрских команд: карты, антидетект, клоакинг, прокси, трекеры и расходники.",
};

export default function ServicesPage() {
  const services = getServiceCategories();
  const tools = getUtilityIdeas();

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0f0f11]/92 p-6 lg:p-10">
        <SectionHeading
          eyebrow="Сервисы"
          title="Сервисы для арбитража трафика и партнёрского маркетинга"
          description="Раздел с сервисными категориями: карты, антидетект, клоакинг, прокси, трекеры и расходники."
        />
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.slug}
            className="rounded-[30px] border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-2xl font-semibold text-white">{service.name}</h2>
            <p className="mt-3 text-sm leading-7 text-white/58">{service.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.useCases.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </article>
        ))}
      </div>
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6">
        <h2 className="text-2xl font-semibold text-white">Полезные инструменты</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <article key={tool.name} className="rounded-[24px] border border-white/10 bg-[#101012] p-5">
              <h3 className="text-lg font-semibold text-white">{tool.name}</h3>
              <p className="mt-3 text-sm leading-7 text-white/58">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
