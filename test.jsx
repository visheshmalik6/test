import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  ExternalLink,
  Mail,
  Code,
  Cpu,
  Figma,
} from "lucide-react";

/* -------------------- helpers -------------------- */

const Section = ({ id, children }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="py-28 px-6 max-w-7xl mx-auto"
  >
    {children}
  </motion.section>
);

/* -------------------- data -------------------- */

const projects = [
  {
    title: "Flappy Bird Game",
    desc: "Canvas-based game with physics, collision detection, and game loop.",
    tech: ["JavaScript", "Canvas"],
    link: "https://flappybirdgame-virid.vercel.app/",
  },
  {
    title: "Chat Bot",
    desc: "Rule-based chatbot with dynamic UI rendering.",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "https://visheshmalik6.github.io/chat-bot/",
  },
  {
    title: "Admin Panel",
    desc: "CRUD admin interface for managing records.",
    tech: ["JavaScript", "LocalStorage"],
    link: "https://visheshmalik6.github.io/Admin-Panel/",
  },
  {
    title: "Rock Paper Scissors",
    desc: "Interactive browser game with state logic.",
    tech: ["JavaScript"],
    link: "https://visheshmalik6.github.io/Rock-Paper-Sissor/",
  },
  {
    title: "To-Do App",
    desc: "Responsive task manager with persistence.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://visheshmalik6.github.io/To-Do-List/",
  },
];

const services = [
  {
    icon: <Code />,
    title: "Frontend Development",
    desc: "Fast, responsive interfaces using React & modern JS.",
  },
  {
    icon: <Figma />,
    title: "UI / UX Design",
    desc: "Minimal, clean interfaces with strong usability focus.",
  },
  {
    icon: <Cpu />,
    title: "IoT Development",
    desc: "Arduino & ESP32 based automation systems.",
  },
];

/* -------------------- component -------------------- */

export default function Portfolio() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handler = () => {
      const ids = ["home", "about", "services", "projects", "contact"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="bg-[#0b0b0f] text-white font-sans">
      {/* ---------------- NAV ---------------- */}
      <header className="fixed w-full z-50 backdrop-blur bg-black/40 border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-xl font-bold">
            Vishesh<span className="text-pink-500">.</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm">
            {["home", "about", "services", "projects", "contact"].map((i) => (
              <a
                key={i}
                href={`#${i}`}
                className={`${
                  active === i ? "text-pink-500" : "text-gray-400"
                } hover:text-pink-400 transition`}
              >
                {i.toUpperCase()}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* ---------------- HERO ---------------- */}
      <section
        id="home"
        className="min-h-screen flex items-center px-6 max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-14 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Vishesh <br />
              <span className="text-pink-500">Malik</span>
            </h1>

            <p className="mt-6 text-gray-400 text-lg max-w-xl">
              I build modern web experiences and real-world IoT systems —
              focused on performance, design, and clean architecture.
            </p>

            <div className="flex gap-5 mt-8">
              <a
                href="#projects"
                className="px-6 py-3 bg-pink-500 rounded-full font-medium hover:scale-105 transition"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-white/20 rounded-full hover:bg-white/10 transition"
              >
                Contact
              </a>
            </div>

            <div className="flex gap-5 mt-8 text-gray-400">
              <a href="https://github.com/visheshmalik6" target="_blank">
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/in/vishesh-malik-950494294/"
                target="_blank"
              >
                <Linkedin />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="hidden md:flex justify-center"
          >
            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 blur-2xl opacity-40 absolute" />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
              alt="profile"
              className="w-72 h-72 object-cover rounded-full border border-white/10 relative"
            />
          </motion.div>
        </div>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <Section id="about">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>
        <p className="text-gray-400 max-w-3xl leading-relaxed">
          I’m a Computer Science student passionate about frontend development
          and IoT systems. I enjoy building products that feel fast, intuitive,
          and purposeful — from interactive web apps to hardware-software
          integrations.
        </p>
      </Section>

      {/* ---------------- SERVICES ---------------- */}
      <Section id="services">
        <h2 className="text-4xl font-bold mb-16">What I Do</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="text-pink-500 mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ---------------- PROJECTS ---------------- */}
      <Section id="projects">
        <h2 className="text-4xl font-bold mb-16">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col"
            >
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                className="mt-auto flex items-center gap-2 text-pink-500 hover:underline"
              >
                View Project <ExternalLink size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ---------------- CONTACT ---------------- */}
      <Section id="contact">
        <h2 className="text-4xl font-bold mb-8">Contact</h2>
        <p className="text-gray-400 mb-6">
          Let’s build something meaningful together.
        </p>
        <a
          href="mailto:your-email@example.com"
          className="inline-flex items-center gap-3 px-6 py-3 bg-pink-500 rounded-full font-medium hover:scale-105 transition"
        >
          <Mail /> Email Me
        </a>
      </Section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="py-10 text-center text-gray-500 border-t border-white/5">
        © {new Date().getFullYear()} Vishesh Malik
      </footer>
    </div>
  );
}
