import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, BriefcaseBusiness, MapPin, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import { Reveal } from "../components/UI.jsx";

function RoleRotator() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % profile.roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="role-rotator" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={profile.roles[index]}
          initial={reduceMotion ? false : { opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -9 }}
          transition={{ duration: 0.25 }}
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function About() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <div className="availability-pill"><span /> {profile.status}</div>
            <p className="mt-7 font-semibold text-slate-500">Hello, I’m</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.65rem]">
              {profile.name}
            </h1>
            <div className="mt-4 min-h-[38px] text-xl font-semibold text-cyan sm:text-2xl">
              <RoleRotator />
            </div>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">{profile.summary}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-cyan" />{profile.location}</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={16} className="text-cyan" />{profile.availability}</span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a className="button-primary" href={profile.resumePath} download>
                <ArrowDownToLine size={17} /> Download Resume
              </a>
              <a className="button-secondary" href={`mailto:${profile.email}`}>
                Contact Me <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[390px] lg:mr-3">
            <div className="profile-art-card">
              <div className="profile-art-top"><span>CAREER SNAPSHOT</span><Sparkles size={16} /></div>
              <div className="profile-placeholder" role="img" aria-label="Professional profile image placeholder">
                <div className="placeholder-ring"><img src="https://media.licdn.com/dms/image/v2/D5635AQEyyylUq33KXw/profile-framedphoto-shrink_800_800/profile-framedphoto-shrink_800_800/0/1678114957816?e=1797170400&v=beta&t=QBcmcgtGIXAr4IsofOv50rFM0H3HDvoQ90-dscxwqDY"  alt="image" /></div>
                <div className="placeholder-caption">PROFILE PHOTO</div>
              </div>
              <div className="profile-card-bottom">
                <div>
                  <p className="text-lg font-extrabold text-ink">{profile.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{profile.role} · {profile.location}</p>
                </div>
                <span className="profile-check">✓</span>
              </div>
            </div>
            <motion.div
              className="experience-float"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="experience-number">{profile.experience}</span>
              <span className="text-xs font-medium text-slate-500">Professional experience</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">AT A GLANCE</p>
              <h2 className="section-title">A quick introduction</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">A practical frontend skill set, professional experience, and readiness to contribute.</p>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { number: "10", label: "Core technologies", detail: "Tools and skills used across projects", icon: "01" },
            { number: profile.experience, label: "Professional experience", detail: `Frontend development at ${profile.company.name}`, icon: "02" },
            { number: "0 days", label: "Notice period", detail: profile.availability, icon: "03" },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <article className="overview-card">
                <span className="overview-index">{item.icon}</span>
                <p className="mt-7 font-display text-3xl font-extrabold text-ink">{item.number}</p>
                <h3 className="mt-2 font-bold text-slate-800">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="next-step-card">
            <div>
              <p className="eyebrow">CAREER EXPERIENCE</p>
              <h2 className="mt-2 font-display text-xl font-extrabold text-ink">See how I’ve contributed at {profile.company.name}</h2>
            </div>
            <Link to="/experience" className="button-secondary">
              View experience <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
