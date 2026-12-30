import { SITE } from "../data.js";
import { useTyped } from "../hooks.js";
import { Container, Icon, Socials } from "./ui.jsx";

export default function Hero() {
  const typed = useTyped(SITE.typed);
  return (
    <section className="bg-hero relative overflow-hidden text-white">
      <Container className="flex flex-col items-center justify-center gap-8 pt-36 pb-24 text-center lg:flex-row lg:pt-64 lg:pb-48 lg:text-left">
        <div className="grid size-48 shrink-0 place-items-center overflow-hidden rounded-full border-8 border-primary bg-linear-to-br from-white to-lila font-header text-6xl font-bold text-primary shadow-xl sm:size-60 sm:text-7xl">
          {SITE.photo ? <img src={SITE.photo} alt={SITE.name} className="size-full object-cover" /> : SITE.initials}
        </div>
        <div>
          <h1 className="font-header text-4xl leading-tight sm:text-5xl md:text-6xl">Hello I'm {SITE.name}!</h1>
          <p className="mt-2.5 min-h-8 text-xl font-light">
            {typed}
            <span className="ml-0.5 animate-blink text-yellow motion-reduce:animate-none">|</span>
          </p>
          <p className="mx-auto mt-3 max-w-xl font-light opacity-90 lg:mx-0">{SITE.tagline}</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <p className="flex items-center text-lg uppercase">
              Let's connect <Icon name="bx-chevron-right" className="text-3xl text-yellow" />
            </p>
            <Socials light />
          </div>
        </div>
      </Container>
    </section>
  );
}
