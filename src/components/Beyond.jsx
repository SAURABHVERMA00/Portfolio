import { SITE } from "../data.js";
import { CenterGrid, Icon, Reveal, Section, SectionTitle, centerCell } from "./ui.jsx";

export default function Beyond() {
  return (
    <Section id="beyond" grey>
      <SectionTitle title="Beyond Coding" subtitle="What keeps me busy outside of work" />
      <CenterGrid>
        {SITE.beyond.map((b) => (
          <Reveal key={b.text} className={centerCell}>
            <div className="group h-full rounded bg-white px-6 py-9 text-center shadow transition duration-300 hover:-translate-y-1 hover:bg-primary">
              <Icon name={b.icon} className="text-6xl text-primary transition-colors duration-300 group-hover:text-yellow" />
              <p className="pt-4 font-semibold transition-colors duration-300 group-hover:text-white">{b.text}</p>
            </div>
          </Reveal>
        ))}
      </CenterGrid>
    </Section>
  );
}
