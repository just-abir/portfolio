"use client";
import { useEffect, useState } from "react";

const links = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(""); // "" = hero (no link active)

  useEffect(() => {
    const ids = links.map(([, href]) => href.slice(1));
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // the last section whose top has passed ~40% of the viewport is the active one
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // page bottom: the last section may be too short to reach the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`fixed top-0 z-20 w-full border-b transition duration-300 ${scrolled ? "border-line bg-bg/80 backdrop-blur-[18px]" : "border-transparent"}`}>
      <nav className="container-x flex h-[68px] items-center justify-between sm:h-[76px]">
        <a href="#home" className="text-[19px] font-extrabold tracking-[-.06em]">abir<span className="text-accent">.</span></a>
        <ul className={`${open ? "flex" : "hidden"} absolute left-4 right-4 top-[68px] flex-col rounded-2xl border border-line bg-[#141821] p-[18px] sm:static sm:flex sm:flex-row sm:items-center sm:gap-[30px] sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0`}>
          {links.map(([label, href]) => {
            const isActive = active === href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => { setOpen(false); setActive(href.slice(1)); }}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block px-2 py-3 text-[13px] transition-colors duration-300 hover:text-accent sm:p-0 sm:after:absolute sm:after:-bottom-1.5 sm:after:left-0 sm:after:h-[2px] sm:after:rounded-full sm:after:bg-accent sm:after:transition-all sm:after:duration-300 sm:after:content-[''] ${
                    isActive ? "font-bold text-accent sm:after:w-full" : "text-[#b7bdc9] sm:after:w-0"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
        <a href="#contact" className="btn btn-primary hidden sm:inline-flex">Let&apos;s talk <span>↗</span></a>
        <button aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}
          className="grid h-[42px] w-[42px] place-items-center rounded-xl border border-line bg-surface sm:hidden">
          {open ? "✕" : "☰"}
        </button>
      </nav>
    </div>
  );
}
