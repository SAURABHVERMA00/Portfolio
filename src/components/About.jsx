import { SITE } from "../data.js";
import { Icon, Section, SectionTitle, Socials, Tags } from "./ui.jsx";

export default function About() {
  return (
    <Section id="about" grey>
      <div className="flex flex-col items-center gap-12 lg:flex-row">
        <div className="w-full max-w-2xl text-center lg:w-3/5 lg:max-w-none lg:text-left">
          <SectionTitle left title="Who am I?" subtitle={`I'm ${SITE.name}, a ${SITE.role}`} />
          {SITE.about.map((p) => (
            <p key={p} className="pt-5 leading-relaxed text-grey-20">{p}</p>
          ))}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <p className="flex items-center text-lg font-semibold text-grey-20 uppercase">
              Connect with me <Icon name="bx-chevron-right" className="text-2xl text-primary" />
            </p>
            <Socials />
          </div>
          {SITE.resume && (
            <a
              href={SITE.resume}
              download
              className="mt-6 inline-flex items-center gap-1 rounded bg-primary px-8 py-3 font-header text-lg font-bold text-white uppercase transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Download CV <Icon name="bx-download" className="text-2xl" />
            </a>
          )}
        </div>

        <div className="w-full max-w-2xl lg:w-2/5 lg:max-w-none">
          <div className="divide-y divide-lila rounded bg-white px-6 py-2 shadow">
            {SITE.facts.map((f) => (
              <div key={f.label} className="flex items-center gap-4 py-4">
                <Icon name={f.icon} className="shrink-0 text-3xl text-primary" />
                <div>
                  <span className="block text-xs font-bold text-grey-40 uppercase">{f.label}</span>
                  <strong className="block font-semibold">{f.value}</strong>
                </div>
              </div>
            ))}
          </div>
          <h4 className="mt-7 font-semibold uppercase">Currently exploring</h4>
          <Tags items={SITE.exploring} className="pt-4" pill="bg-white" />
        </div>
      </div>
    </Section>
  );
}
