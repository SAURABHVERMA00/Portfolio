import { SITE } from "../data.js";
import { Container, Socials } from "./ui.jsx";

export default function Footer() {
  return (
    <footer className="bg-primary py-6 text-white">
      <Container className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
        <p className="font-light">
          &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
        <Socials light />
      </Container>
    </footer>
  );
}
