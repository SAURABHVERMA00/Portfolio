import { SITE } from "../data.js";
import { useInView } from "../hooks.js";

export const isExternal = (url) => /^https?:/.test(url);
export const linkProps = (url) => (isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Container({ className = "", children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 ${className}`}>{children}</div>;
}

export function Section({ id, grey = false, children }) {
  return (
    <section id={id} className={`py-16 md:py-20 ${grey ? "bg-grey-50" : ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionTitle({ title, subtitle, left = false }) {
  const align = left ? "text-center lg:text-left" : "text-center";
  return (
    <>
      <h2 className={`font-header text-4xl leading-tight font-semibold text-primary uppercase sm:text-5xl lg:text-6xl ${align}`}>
        {title}
      </h2>
      {subtitle && (
        <h3 className={`pt-6 font-header text-xl font-medium sm:text-2xl lg:text-3xl ${align}`}>{subtitle}</h3>
      )}
    </>
  );
}

export function Icon({ name, className = "" }) {
  return <i className={`bx ${name} ${className}`} aria-hidden="true" />;
}

export function Socials({ light = false, className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {SITE.socials.map((s) => (
        <a
          key={s.label}
          href={s.url}
          {...linkProps(s.url)}
          aria-label={s.label}
          title={s.label}
          className={`text-2xl leading-none transition hover:-translate-y-0.5 hover:text-yellow ${light ? "text-white" : "text-primary"}`}
        >
          <Icon name={s.icon} />
        </a>
      ))}
    </div>
  );
}

export function Tags({ items, className = "", pill = "bg-grey-50" }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <span key={t} className={`rounded-full border border-lila px-3 py-0.5 text-[0.8rem] font-semibold text-primary ${pill}`}>
          {t}
        </span>
      ))}
    </div>
  );
}

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const [ref, inView] = useInView(0.12);
  return (
    <Tag
      ref={ref}
      className={`transition duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Centered wrapping grid: 1 column on phones, 2 on tablets, 3 on desktop; a short last row stays centered. */
export function CenterGrid({ children }) {
  return <div className="flex flex-wrap justify-center gap-6 pt-12 md:gap-10">{children}</div>;
}
export const centerCell = "w-full md:w-[calc((100%-2.5rem)/2)] lg:w-[calc((100%-5rem)/3)]";
