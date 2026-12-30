import { useEffect, useState } from "react";
import { SITE } from "../data.js";
import { Container, Icon } from "./ui.jsx";

const LINKS = [
  ["about", "About"],
  ["services", "Services"],
  ["portfolio", "Projects"],
  ["skills", "Skills"],
  ["work", "Experience"],
  ["beyond", "Beyond"],
  ["contact", "Contact"],
];
const linkText = "font-header font-semibold uppercase text-white";

export default function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 40);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section currently in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${stuck ? "bg-primary py-2.5 shadow-lg" : "py-5"}`}>
        <Container className="flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-header text-[1.35rem] font-bold tracking-wide text-white">
            <span className="size-3.5 rounded-full bg-yellow ring-[5px] ring-yellow/25" />
            {SITE.name}
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {LINKS.map(([id, label]) => (
                <li key={id} className="group">
                  <a href={`#${id}`} className={`block pt-0.5 pb-1 ${linkText}`}>{label}</a>
                  <span
                    className={`block h-0.5 w-full origin-left bg-yellow transition-transform duration-300 group-hover:scale-x-100 ${
                      active === id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </nav>
          <button className="cursor-pointer text-4xl leading-none text-white lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Icon name="bx-menu" />
          </button>
        </Container>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[70] bg-black/70 transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div
          className={`absolute top-0 right-0 min-h-full w-2/3 max-w-xs bg-primary px-8 pt-16 pb-8 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="absolute top-3 right-3 cursor-pointer text-4xl leading-none text-white" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="bx-x" />
          </button>
          <ul>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} tabIndex={open ? 0 : -1} className={`block py-2.5 hover:text-yellow ${linkText}`} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-5 bottom-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-yellow text-3xl text-primary-dark shadow-xl transition duration-300 ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-2.5 opacity-0"
        }`}
      >
        <Icon name="bx-up-arrow-alt" />
      </button>
    </>
  );
}
