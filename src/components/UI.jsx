import { motion, useReducedMotion } from "framer-motion";

export function PageIntro({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="section-title">{title}</h1>
      {description && <p className="mt-4 leading-7 text-slate-600">{description}</p>}
    </div>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({ children }) {
  return <h2 className="mb-5 font-display text-xl font-extrabold text-ink">{children}</h2>;
}
