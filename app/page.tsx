import Image from "next/image";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import TechIcon from "@/components/TechIcon";
import OrbitTags from "@/components/OrbitTags";
import ContactIcon, { ContactIconName } from "@/components/ContactIcons";
import { profile, skills, projects, journey } from "@/lib/data";

const Accent = ({ children }: { children: React.ReactNode }) => <span className="text-accent">{children}</span>;

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section id="home" className="relative flex min-h-screen items-center pb-[90px] pt-[130px] sm:pt-[140px]">
          <div className="container-x grid items-center gap-[30px] md:grid-cols-[1.15fr_.85fr] md:gap-[60px]">
            <Reveal>
              <div className="mb-[27px] inline-flex items-center gap-[9px] rounded-full border border-line bg-white/[.025] px-[13px] py-2 font-mono text-[11px] text-[#c4cbd6]">
                <span className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_0_5px_rgba(184,243,107,.12)]" /> AVAILABLE FOR OPPORTUNITIES
              </div>
              <p className="kicker">Hello, I&apos;m</p>
              <h1 className="text-[clamp(3.1rem,17vw,5rem)] font-extrabold leading-[.99] tracking-[-.085em] sm:text-[clamp(3.25rem,8vw,6.7rem)]">
                {profile.firstName}<br />
                <span className="text-transparent [-webkit-text-stroke:1px_rgba(244,245,247,.72)]">{profile.lastName}</span>
              </h1>
              <p className="my-[27px] mb-[30px] max-w-[520px] text-base text-muted">{profile.tagline}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="btn btn-primary">Explore my work <span className="text-[17px]">↗</span></a>
                <a href="#contact" className="btn btn-secondary">Get in touch</a>
              </div>
              <div className="mt-[38px] flex flex-wrap gap-[13px] font-mono text-[11px] uppercase text-muted sm:mt-[54px] sm:gap-[26px]">
                <span>⌁ {profile.location}</span>
                <span>✳ {profile.role}</span>
              </div>
            </Reveal>
            <Reveal className="relative grid min-h-[300px] place-items-center sm:min-h-[350px] md:min-h-[470px]">
              <div className="orbit" aria-label="Abstract developer illustration">
                <div className="core">&lt;/&gt;</div>
                <OrbitTags />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container-x">
            <Reveal><p className="kicker">01 / About me</p></Reveal>
            <Reveal><h2 className="title">Curious mind. <Accent>Practical builder.</Accent></h2></Reveal>
            <div className="mt-[55px] grid gap-[25px] md:grid-cols-[.8fr_1.2fr] md:gap-[90px]">
              <Reveal className="about-card">
                <div>
                  <p className="font-mono text-[11px] text-muted">A LITTLE INTRODUCTION</p>
                  <div className="text-[76px] font-extrabold leading-none tracking-[-.09em] text-accent">01<span className="text-[30px]">/</span></div>
                </div>
                <div>
                  <p className="max-w-[220px] text-sm">Learning continuously, building consistently, and improving one project at a time.</p>
                  <p className="mt-4 font-mono text-[10px] text-accent">LEARN · BUILD · REPEAT</p>
                </div>
              </Reveal>
              <Reveal className="text-[15px] text-[#b3bac7]">
                {profile.about.map((p, i) => <p key={i} className={i ? "mt-[17px]" : ""}>{p}</p>)}
                <div className="mt-7 grid grid-cols-2 gap-[18px] sm:gap-[14px]">
                  {profile.facts.map((f) => (
                    <div key={f.label} className="border-t border-line pt-[13px]">
                      <small className="mb-[5px] block font-mono text-[10px] uppercase text-muted">{f.label}</small>
                      <strong className="text-[13px] text-ink">{f.value}</strong>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="container-x">
            <Reveal><p className="kicker">02 / Toolkit</p></Reveal>
            <Reveal><h2 className="title">Tools I use to <Accent>bring ideas to life.</Accent></h2></Reveal>
            <Reveal><p className="intro">From interfaces to APIs to AI pipelines — the stack I use to design, build, and ship.</p></Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {skills.map((g) => (
                <Reveal key={g.title} className="rounded-[18px] border border-line bg-white/[.025] p-[25px]">
                  <h3 className="mb-[17px] text-base font-bold">{g.title}</h3>
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-3">
                    {g.items.map((s) => (
                      <div key={s.name} className="group flex flex-col items-center gap-2.5 rounded-xl border border-white/10 bg-[#171b24] px-2 py-3.5 opacity-90 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface2 hover:opacity-100">
                        <TechIcon name={s.name} icon={s.icon} color={s.color} />
                        <span className="text-center font-mono text-[10px] leading-tight text-[#c6ccd6] transition-colors duration-300 group-hover:text-accent">{s.name}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="container-x">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <Reveal><p className="kicker">03 / Selected work</p></Reveal>
                <Reveal><h2 className="title">Some things I&apos;ve <Accent>built.</Accent></h2></Reveal>
              </div>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {projects.map((p) => (
                <Reveal as="article" key={p.title} className="project group">
                  <div className={`project-visual bg-gradient-to-br ${p.gradient}`}>
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={`${p.title} screenshot`}
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="mock-window">
                        <div className="mock-top"><i /><i /><i /></div>
                        <div className="mock-body"><div className="mock-block" /><div className="mock-block" /><div className="mock-block" /></div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-[22px]">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[19px] font-bold tracking-[-.04em]">{p.title}</h3>
                      <span className="font-mono text-[10px] text-muted">{p.status ?? p.year}</span>
                    </div>
                    <p className="mb-3 mt-2.5 text-[13px] text-muted">{p.description}</p>
                    <ul className="mb-[18px] space-y-1 text-[12px] text-[#b3bac7]">
                      {p.highlights.map((h) => <li key={h} className="flex gap-2"><span className="text-accent">▹</span>{h}</li>)}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-x-2 gap-y-1 font-mono text-[10px] text-accent">
                      {p.stack.map((s, i) => <span key={s}>{i > 0 && <span className="mr-2 text-muted">·</span>}{s}</span>)}
                    </div>
                    {(p.live || p.github) && (
                      <div className="mt-[18px] flex gap-4 border-t border-line pt-4 font-mono text-[11px]">
                        {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="hover:text-accent">Live site ↗</a>}
                        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="hover:text-accent">GitHub ↗</a>}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="section">
          <div className="container-x">
            <Reveal><p className="kicker">04 / My journey</p></Reveal>
            <Reveal><h2 className="title">Learning is a <Accent>continuous process.</Accent></h2></Reveal>
            <div className="timeline">
              {journey.map((j) => (
                <Reveal key={j.title} className="grid grid-cols-[18px_1fr] gap-[26px] pb-[38px]">
                  <span className="timeline-dot" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-accent">{j.date}</span>
                    <h3 className="my-1.5 text-lg font-bold">{j.title}</h3>
                    <p className="max-w-[620px] text-[13px] text-muted">{j.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container-x">
            <Reveal><p className="kicker">05 / Contact</p></Reveal>
            <Reveal className="mt-[45px] flex flex-col items-start justify-between gap-[30px] rounded-[26px] border border-accent/25 bg-[#12161c] p-[clamp(28px,6vw,65px)] md:flex-row md:items-end"
            >
              <div>
                <h2 className="max-w-[620px] text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.05] tracking-[-.07em]">Have an idea?<br /><Accent>Let&apos;s build it.</Accent></h2>
                <p className="mt-[15px] text-muted">I&apos;m open to collaboration, internships, and interesting conversations.</p>
              </div>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {([
                { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: "linkedin", label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
                { icon: "github", label: "GitHub", value: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github },
                { icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
              ] as { icon: ContactIconName; label: string; value: string; href: string }[]).map((c) => (
                <Reveal key={c.label}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex h-full flex-col gap-[18px] rounded-[18px] border border-line bg-white/[.025] p-[22px] transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface2"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-[#171b24] text-accent transition duration-300 group-hover:scale-110 group-hover:border-accent/40">
                      <ContactIcon name={c.icon} />
                    </span>
                    <span>
                      <small className="mb-1 block font-mono text-[10px] uppercase tracking-[.12em] text-muted">{c.label}</small>
                      <strong className="break-all text-[13px] font-bold transition-colors duration-300 group-hover:text-accent">{c.value}</strong>
                    </span>
                    <span className="mt-auto self-end font-mono text-[13px] text-muted transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">↗</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-7 font-mono text-[10px] text-muted">
        <div className="container-x flex flex-wrap justify-between gap-[15px]">
          <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}. BUILT WITH CURIOSITY.</span>
          <div className="flex gap-[18px]">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">GITHUB ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">LINKEDIN ↗</a>
          </div>
          <a href="#home" className="hover:text-accent">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
