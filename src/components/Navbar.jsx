import { useEffect, useState } from "react";

const links = [
  { label: "Expériences", href: "#experiences" },
  { label: "Compétences", href: "#competences" },
  { label: "Formation", href: "#formation" },
  { label: "Projets", href: "#projets" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-petrol text-white">
      <nav aria-label="Navigation principale" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#accueil" onClick={() => setOpen(false)} className="wide text-lg font-bold">
          Hugo Poisot
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-mist underline-offset-8 hover:text-white hover:underline">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="rounded-md border border-white/40 px-4 py-2 font-medium hover:border-white">
            Contact
          </a>
        </div>

        <button
          type="button"
          className="-mr-3 px-3 py-3 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </nav>

      <div id="menu-mobile" hidden={!open} className="absolute inset-x-0 top-16 border-t border-white/15 bg-petrol pb-4 shadow-lg md:hidden">
        <ul className="wrap">
          {[...links, { label: "Contact", href: "#contact" }].map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-lg">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
