import { SITE } from "../data.js";
import { Icon, Reveal, Section, SectionTitle } from "./ui.jsx";

export default function Experience() {
  return (
    <Section id="work">
      <SectionTitle title="Experience & Education" subtitle="Here's where I've been so far" />
      <div className="relative mx-auto mt-12 w-full lg:w-4/5">
        {/* vertical line of the timeline */}
        <span className="absolute inset-y-0 left-[calc(40%+2.5rem)] hidden w-0.5 bg-grey-40 md:block" />
        {SITE.experience.map((job) => (
          <Reveal key={job.company + job.title} className="mt-10 flex flex-col text-center md:flex-row md:text-left">
            <div className="flex items-start justify-center gap-3 md:w-2/5 md:justify-start">
              <strong className="font-header text-xl leading-6 font-bold text-secondary md:max-w-3/4">{job.company}</strong>
              <span className="mt-3 hidden h-0.5 flex-1 bg-grey-70 md:block" />
            </div>
            <div className="relative mt-3 flex justify-center gap-8 md:mt-0 md:w-3/5 md:justify-start md:pl-18">
              <span className="absolute top-1 left-8 hidden size-4 rounded-full border-2 border-grey-40 bg-white md:block" />
              <Icon name="bxs-right-arrow" className="mt-1 hidden text-primary md:block" />
              <div>
                <span className="block font-bold text-grey-40">{job.period}</span>
                <span className="block pt-2 font-header text-xl font-bold text-primary uppercase">{job.title}</span>
                <ul className="pt-2">
                  {job.points.map((point) => (
                    <li key={point} className="relative py-1 md:pl-4">
                      <span className="absolute top-3.5 left-0 hidden size-1.5 rounded-full bg-primary md:block" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
