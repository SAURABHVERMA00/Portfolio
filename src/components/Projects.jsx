import { SITE } from "../data.js";
import { CenterGrid, Icon, Reveal, Section, SectionTitle, Tags, centerCell, linkProps } from "./ui.jsx";

export default function Projects() {
  return (
    <Section id="portfolio">
      <SectionTitle title="Featured Projects" subtitle="Here's what I have built" />
      <CenterGrid>
        {SITE.projects.map((p) => (
          <Reveal key={p.title} className={centerCell}>
            <a
              href={p.url}
              {...linkProps(p.url)}
              className="group block h-full overflow-hidden rounded bg-white shadow transition duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              <div
                className="relative grid h-60 place-items-center overflow-hidden text-white"
                style={{ backgroundImage: `linear-gradient(135deg, ${p.color[0]}, ${p.color[1]})` }}
              >
                <span className="bg-dots absolute inset-0 opacity-50" />
                <Icon name={p.icon} className="relative text-8xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
              </div>
              <div className="px-5 pt-6 pb-7">
                <h3 className="font-header text-[1.35rem] font-bold text-primary">{p.title}</h3>
                <p className="pt-2 text-grey-20">{p.text}</p>
                <Tags items={p.tags} className="pt-4" />
              </div>
            </a>
          </Reveal>
        ))}
      </CenterGrid>
    </Section>
  );
}
