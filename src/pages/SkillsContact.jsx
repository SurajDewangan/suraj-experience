import { useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Check, ExternalLink, Github, Linkedin, Mail, MessageSquare, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/profile.js";
import { PageIntro, Reveal, SectionLabel } from "../components/UI.jsx";

function ProjectAction({ url, label, icon: Icon }) {
  if (!url) {
    return (
      <span className="project-action project-action-disabled" aria-label={`${label} link not configured`}>
        <Icon size={15} /> {label} <span className="sr-only">(link not configured)</span>
      </span>
    );
  }
  return (
    <a className="project-action" href={url} target="_blank" rel="noreferrer">
      <Icon size={15} /> {label} <ExternalLink size={13} />
    </a>
  );
}

export default function SkillsContact() {
  const [sent, setSent] = useState(false);
  const reduceMotion = useReducedMotion();


  
function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  const subject = `Career enquiry from ${name}`;

  const body = `Name: ${name}
Email: ${email}

Message:
${message}`;

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: profile.email,
    su: subject,
    body: body,
  });

  const gmailUrl = `https://mail.google.com/mail/?${params.toString()}`;

  window.open(gmailUrl, "_blank");

  form.reset();
}


  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
      <PageIntro
        eyebrow="CAPABILITIES & CONTACT"
        title="Skills, work & contact"
        description="A quick view of my frontend toolkit, selected work samples, and the best ways to get in touch."
      />

      <div className="mb-16">
        <SectionLabel>Technical skills</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((skill, index) => (
            <Reveal key={skill.name} delay={(index % 3) * 0.04}>
              <article className="skill-card">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-800">{skill.name}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-slate-400">{skill.group}</p>
                  </div>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                <div className="skill-track" role="progressbar" aria-label={`${skill.name} proficiency`} aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
                  <motion.span
                    initial={reduceMotion ? { width: `${skill.level}%` } : { width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.035, ease: "easeOut" }}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>



      

      <div className="mb-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <SectionLabel>Projects & work samples</SectionLabel>
          {/* <p className="mb-5 text-sm text-slate-500">Project links can be added in <code>src/data/profile.js</code>.</p> */}
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {profile.projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.07}>
              <article className="project-card">
                <div className={`project-preview project-preview-${index + 1}`} role="img" aria-label={project.imageLabel}>
                 <img src={project.imgUrl} alt="image" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-extrabold text-ink">{project.name}</h3>
   
   
<div className="relative group">
  <p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-600 line-clamp-4">
    {project.description}
  </p>

  {/* White Professional Tooltip */}
  <div
    className="
      absolute left-0 top-full z-50 mt-3
      w-[320px] max-w-[85vw]
      rounded-xl border border-slate-200
      bg-white p-4
      text-sm leading-6 text-slate-700
      shadow-xl shadow-slate-900/10
      opacity-0 invisible translate-y-2
      group-hover:opacity-100
      group-hover:visible group-hover:translate-y-0
      transition-all duration-300 ease-out
      pointer-events-none
    "
  >
    <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-black-700">
      Project Description
    </span>

    {project.description}

    <span className="absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-slate-200 bg-white" />
  </div>
</div>


                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => <span className="mini-tag" key={technology}>{technology}</span>)}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                    <ProjectAction url={project.liveUrl} label="Live demo" icon={ExternalLink} />
                    {/* <ProjectAction url={project.githubUrl} label="GitHub" icon={Github} /> */}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">LET’S CONNECT</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white">Ready for the next opportunity.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-blue-100/80">I’m open to frontend opportunities and available for immediate joining. Reach out to discuss how I can contribute to your team.</p>
          <div className="mt-7 space-y-4">
            <a className="contact-detail" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a>
            <span className="contact-detail"><MessageSquare size={17} />{profile.phone}</span>
            {profile.linkedinUrl ? (
              <a className="contact-detail" href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn profile</a>
            ) : (
              <span className="contact-detail contact-muted"><Linkedin size={17} />LinkedIn profile — add URL in config</span>
            )}
            {/* {profile.githubUrl ? (
              <a className="contact-detail" href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={17} />GitHub profile</a>
            ) : (
              <span className="contact-detail contact-muted"><Github size={17} />GitHub profile — add URL in config</span>
            )} */}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="button-light" href={profile.resumePath} download><ArrowDownToLine size={16} /> Download Resume</a>
            <a className="button-outline-light" href={`mailto:${profile.email}`}>Contact Me <ArrowUpRight size={16} /></a>
          </div>
        </div>

        <div className="contact-form-card">
          <h3 className="font-display text-xl font-extrabold text-ink">Send a message</h3>
          <p className="mt-1 text-sm text-slate-500">Your email app will open with your message ready to send.</p>
          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <label className="form-field">Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
            <label className="form-field">Email<input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
            <label className="form-field">Message<textarea name="message" rows="4" placeholder="How can I help?" required /></label>
            <button type="submit" className="button-primary w-full justify-center"><Send size={16} /> Send message</button>
            {sent && <p role="status" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700"><Check size={16} /> Email draft opened in your mail app.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
