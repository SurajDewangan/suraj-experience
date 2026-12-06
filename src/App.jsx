import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteLayout } from "./components/SiteLayout.jsx";
import About from "./pages/About.jsx";
import Experience from "./pages/Experience.jsx";
import SkillsContact from "./pages/SkillsContact.jsx";
import { profile } from "./data/profile.js";

function PageTitle() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": `About Me | ${profile.name}`,
      "/experience": `Work Experience | ${profile.name}`,
      "/skills-contact": `Skills & Contact | ${profile.name}`,
    };
    document.title = titles[location.pathname] || `${profile.name} | Frontend Developer`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <SiteLayout>
      <PageTitle />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/skills-contact" element={<SkillsContact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteLayout>
  );
}
