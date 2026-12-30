import { SITE } from "../data.js";
import { CenterGrid, Icon, Reveal, Section, SectionTitle, Tags, centerCell } from "./ui.jsx";

export default function Skills() {
  return (
    <Section id="skills" grey>
      <SectionTitle title="Technical Skills" subtitle="The tools and technologies I work with" />
      <CenterGrid>
        {SITE.skillGroups.map((g) => (
          <Reveal key={g.title} className={centerCell}>
            <div className="h-full rounded bg-white px-6 py-7 shadow">
              <h3 className="flex items-center gap-2.5 font-header text-xl font-bold text-primary">
                <Icon name={g.icon} className="text-3xl" />
                {g.title}
              </h3>
              <Tags items={g.items} className="pt-4" />
            </div>
          </Reveal>
        ))}
      </CenterGrid>
    </Section>
  );
}
