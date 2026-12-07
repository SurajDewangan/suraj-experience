import { BriefcaseBusiness, Check, Clock3 } from "lucide-react";
import { profile } from "../data/profile.js";
import { PageIntro, Reveal } from "../components/UI.jsx";

export default function Experience() {
  return (
    <section className="mx-auto min-h-[calc(100vh-150px)] max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <PageIntro
        eyebrow="PROFESSIONAL EXPERIENCE"
        title="Work experience"
        description="A focused overview of my professional frontend experience, the work I’ve handled, and the technologies I’ve used."
      />

      <div className="experience-layout">
        <div className="timeline-rail" aria-hidden="true"><span /></div>
        <Reveal className="experience-card">
          <div className="experience-card-heading">
            <div className="company-icon"><BriefcaseBusiness size={23} /></div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow">COMPANY</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">{profile.company.name}</h2>
            </div>
            <span className="current-role-badge">Professional experience</span>
          </div>

          <div className="experience-meta">
            <div>
              <p className="meta-label">POSITION</p>
              <p className="mt-1 font-bold text-slate-800">{profile.company.position}</p>
            </div>
            <div>
              <p className="meta-label">EXPERIENCE</p>
              <p className="mt-1 inline-flex items-center gap-2 font-bold text-slate-800">
                <Clock3 size={15} className="text-cyan" /> {profile.company.duration}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <p className="meta-label">KEY RESPONSIBILITIES</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {profile.company.responsibilities.map((responsibility, index) => (
                <article className="responsibility-card" key={responsibility}>
                  <span className="responsibility-check"><Check size={14} /></span>
                  <p>{responsibility}</p>
                  <span className="responsibility-index">{String(index + 1).padStart(2, "0")}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <p className="meta-label">TECHNOLOGIES & FOCUS</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.experienceTechnologies.map((technology) => (
                <span className="skill-tag" key={technology}>{technology}</span>
              ))}
            </div>
          </div>
          
        </Reveal>
     
      </div>
        <div className="experience-layout mt-4">
        <div className="timeline-rail" aria-hidden="true"><span /></div>
        <Reveal className="experience-card">
          <div className="experience-card-heading">
            <div className="company-icon"><BriefcaseBusiness size={23} /></div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow">COMPANY</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">{profile.company2.name}</h2>
            </div>
            <span className="current-role-badge">Professional experience</span>
          </div>

          <div className="experience-meta">
            <div>
              <p className="meta-label">POSITION</p>
              <p className="mt-1 font-bold text-slate-800">{profile.company2.position}</p>
            </div>
            <div>
              <p className="meta-label">EXPERIENCE</p>
              <p className="mt-1 inline-flex items-center gap-2 font-bold text-slate-800">
                <Clock3 size={15} className="text-cyan" /> {profile.company2.duration}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <p className="meta-label">KEY RESPONSIBILITIES</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {profile.company2.responsibilities.map((responsibility, index) => (
                <article className="responsibility-card" key={responsibility}>
                  <span className="responsibility-check"><Check size={14} /></span>
                  <p>{responsibility}</p>
                  <span className="responsibility-index">{String(index + 1).padStart(2, "0")}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <p className="meta-label">TECHNOLOGIES & FOCUS</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.experienceTechnologies.map((technology) => (
                <span className="skill-tag" key={technology}>{technology}</span>
              ))}
            </div>
          </div>
          
        </Reveal>
     
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          ["Responsive delivery", "Layouts built for mobile, tablet, and desktop."],
          ["Interface development", "Design concepts transformed into usable web experiences."],
          ["Team collaboration", "Frontend tasks delivered alongside cross-functional teammates."],
        ].map(([title, detail], index) => (
          <Reveal key={title} delay={index * 0.07}>
            <div className="experience-highlight"><span>0{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
