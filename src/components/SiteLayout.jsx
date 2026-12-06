import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { navigation, profile } from "../data/profile.js";

export function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen">
      <header className="site-header">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label={`${profile.name}, home`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-mark"><img src="https://media.licdn.com/dms/image/v2/D5635AQEyyylUq33KXw/profile-framedphoto-shrink_800_800/profile-framedphoto-shrink_800_800/0/1678114957816?e=1797170400&v=beta&t=QBcmcgtGIXAr4IsofOv50rFM0H3HDvoQ90-dscxwqDY" width="40" alt="image" /></span>
            <span className="hidden font-display text-sm font-bold tracking-tight text-ink sm:block">
              {profile.name}
            </span>
          </Link>

          <button
            className="mobile-menu-button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <a className="nav-cta" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank">
              Get in touch <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <motion.main
        key={window.location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
      >
        {children}
      </motion.main>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. Professional career presentation.</p>
          <p>{profile.role} <span className="mx-1 text-cyan">·</span> {profile.location}</p>
        </div>
      </footer>
    </div>
  );
}
