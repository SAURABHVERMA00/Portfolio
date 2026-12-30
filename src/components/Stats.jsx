import { SITE } from "../data.js";
import { useCountUp, useInView } from "../hooks.js";
import { Container, Icon } from "./ui.jsx";

function Stat({ stat, start }) {
  const value = useCountUp(stat.value, start);
  return (
    <div className="flex flex-col items-center justify-center gap-3 text-center md:flex-row md:gap-5 md:text-left">
      <Icon name={stat.icon} className="text-5xl text-secondary md:text-7xl" />
      <div>
        <b className="block text-2xl leading-tight font-bold text-primary md:text-4xl">
          {value}
          {stat.suffix}
        </b>
        <span className="font-header text-base font-medium md:text-lg">{stat.label}</span>
      </div>
    </div>
  );
}

export default function Stats() {
  const [ref, inView] = useInView(0.3);
  return (
    <section id="statistics" className="bg-dots-band py-16 lg:py-24">
      <Container>
        <div ref={ref} className="grid grid-cols-2 gap-x-5 gap-y-12 rounded bg-white px-6 py-16 shadow-xl lg:grid-cols-4 lg:py-20">
          {SITE.stats.map((s) => (
            <Stat key={s.label} stat={s} start={inView} />
          ))}
        </div>
      </Container>
    </section>
  );
}
