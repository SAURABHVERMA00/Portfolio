import { useState } from "react";
import { SITE } from "../data.js";
import { Icon, Section, SectionTitle, linkProps } from "./ui.jsx";

const EMPTY = { name: "", email: "", message: "" };
const isBad = (field, value) =>
  !value.trim() || (field === "email" && !/^\S+@\S+\.\S+$/.test(value.trim()));

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [invalid, setInvalid] = useState({});
  const [status, setStatus] = useState(null); // { error: boolean, text: string }

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  // No backend: open the visitor's mail app with the message pre-filled.
  const onSubmit = (e) => {
    e.preventDefault();
    const bad = Object.fromEntries(Object.keys(EMPTY).map((k) => [k, isBad(k, values[k])]));
    setInvalid(bad);
    if (Object.values(bad).some(Boolean)) {
      setStatus({ error: true, text: "Please fill in all fields with a valid email." });
      return;
    }
    const name = values.name.trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${name} (${values.email.trim()})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus({ error: false, text: "Thanks! Your email app should open with the message ready to send." });
    setValues(EMPTY);
  };

  const field = (name) =>
    `w-full rounded bg-white px-4 py-3.5 ring-1 transition outline-none focus:ring-2 focus:ring-primary ${
      invalid[name] ? "ring-2 ring-red-600" : "ring-lila"
    }`;

  return (
    <Section id="contact">
      <SectionTitle title="Let's Connect" subtitle="Have Any Questions?" />
      <p className="mx-auto mt-6 max-w-3xl text-center text-grey-10">{SITE.contactIntro}</p>

      <form onSubmit={onSubmit} noValidate className="mx-auto mt-10 max-w-3xl">
        <div className="flex flex-col gap-5 md:flex-row">
          <input type="text" name="name" placeholder="Name" aria-label="Name" value={values.name} onChange={onChange} className={field("name")} />
          <input type="email" name="email" placeholder="Email" aria-label="Email" value={values.email} onChange={onChange} className={field("email")} />
        </div>
        <textarea name="message" rows={8} placeholder="Message" aria-label="Message" value={values.message} onChange={onChange} className={`mt-5 resize-y ${field("message")}`} />
        <button
          type="submit"
          className="mt-6 inline-flex cursor-pointer items-center gap-1 rounded bg-primary px-8 py-3 font-header text-lg font-bold text-white uppercase transition hover:-translate-y-0.5 hover:bg-primary-dark"
        >
          Send <Icon name="bx-chevron-right" className="text-2xl" />
        </button>
        <p role="status" className={`mt-4 min-h-6 font-semibold ${status?.error ? "text-red-600" : "text-primary"}`}>
          {status?.text}
        </p>
      </form>

      <div className="mt-14 grid grid-cols-1 gap-0.5 border-2 border-grey-50 bg-grey-50 md:grid-cols-2 lg:grid-cols-4">
        {SITE.contact.map((c) => (
          <div key={c.label} className="bg-white px-6 py-8 wrap-anywhere">
            <div className="mb-3 flex items-center gap-2 font-bold text-grey-40 uppercase">
              <Icon name={c.icon} className="text-2xl" />
              {c.label}
            </div>
            {c.url ? (
              <a href={c.url} {...linkProps(c.url)} className="font-bold text-primary hover:underline">{c.value}</a>
            ) : (
              <span className="font-bold text-primary">{c.value}</span>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
