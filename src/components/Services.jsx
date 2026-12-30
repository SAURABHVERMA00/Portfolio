import { SITE } from "../data.js";
import { Icon, Reveal, Section, SectionTitle } from "./ui.jsx";

export default function Services() {
  return (
    <Section id="services">
      <SectionTitle title="Here's what I'm good at" subtitle="Backend, cloud and everything in between" />
      <div className="grid grid-cols-1 gap-6 pt-12 sm:grid-cols-2 md:gap-10 lg:grid-cols-3">
        {SITE.services.map((s) => (
          <Reveal key={s.title}>
            <div className="group h-full rounded bg-white px-8 py-12 text-center shadow transition duration-300 hover:-translate-y-1 hover:bg-primary">
              <Icon name={s.icon} className="text-[5.5rem] text-secondary transition-colors duration-300 group-hover:text-white" />
              <h3 className="pt-6 text-lg font-semibold text-primary uppercase transition-colors duration-300 group-hover:text-yellow lg:text-xl">
                {s.title}
              </h3>
              <p className="pt-4 text-grey-10 transition-colors duration-300 group-hover:text-white">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
