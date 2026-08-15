import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    tag: "Fullstack Developer · Software Engineer · IT Support",
    headline: "Saya membangun aplikasi web yang scalable, aman, dan berpusat pada pengguna.",
    bio: "Lulusan baru Teknik Informatika Universitas Padjadjaran dengan pengalaman dalam pengembangan aplikasi web, pengujian perangkat lunak, pengembangan berbasis Agile, dan dukungan teknis. Berpengalaman menggunakan Next.js, TypeScript, React.js, Supabase, PostgreSQL, Scrum, dan Extreme Programming (XP), serta memiliki pengalaman tambahan dalam administrasi jaringan dan dukungan IT.",
    cta: "Hubungi Saya",
    projects: "Lihat Proyek",

  },
  en: {
    tag: "Fullstack Developer · Software Engineer · IT Support",
    headline: "I build scalable, secure, and user-centric web applications.",
    bio: "Fresh graduate of Informatics Engineering at Universitas Padjadjaran with experience in web application development, software testing, Agile-based development, and technical support. Experienced in Next.js, TypeScript, React.js, Supabase, PostgreSQL, Scrum, and Extreme Programming (XP), with additional experience in network administration and IT support.",
    cta: "Book an intro call",
    projects: "View Projects",

  },
};

export const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-[5vw] relative z-10 pt-32 pb-20" id="home">
      <div className="max-w-5xl mx-auto text-center space-y-8">

        {/* Category Tag */}
        <div
          className="font-metadata text-primary uppercase tracking-widest bg-primary-container/10 inline-block px-5 py-2 rounded-full mb-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "100ms" }}
        >
          {t.tag}
        </div>

        {/* Headline */}
        <h1
          className="font-hero-display text-hero-display-mobile md:text-hero-display text-on-background tracking-tight opacity-0 animate-fade-in-up"
          style={{ animationDelay: "250ms" }}
        >
          {t.headline}
        </h1>

        {/* Tech Partner Badges */}
        <div
          className="flex justify-center items-center gap-8 py-6 opacity-0 animate-fade-in-up grayscale select-none flex-wrap"
          style={{ animationDelay: "400ms" }}
        >
          {["NEXT.JS", "REACT", "TYPESCRIPT", "SUPABASE", "POSTGRESQL"].map((tech) => (
            <span
              key={tech}
              className="font-metadata text-on-surface-variant border border-outline-variant/30 px-3 py-1 rounded hover:scale-105 hover:bg-surface-container-high transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p
          className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed opacity-0 animate-fade-in-up transition-all duration-500"
          style={{ animationDelay: "550ms" }}
        >
          {t.bio}
        </p>

        {/* CTA Actions */}
        <div
          className="pt-8 flex flex-col sm:flex-row justify-center items-center gap-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "700ms" }}
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-on-background text-on-primary px-8 py-4 rounded-full font-metadata uppercase tracking-widest hover:bg-primary hover:scale-105 hover:shadow-lg transition-all duration-300 w-full sm:w-auto shadow-md"
          >
            {t.cta}
            <span className="w-6 h-6 rounded-full bg-surface-container overflow-hidden border border-outline-variant/30 flex-shrink-0">
              <img
                alt="Gerald"
                className="w-full h-full object-cover object-top"
                src="/avatar.jpg"
              />
            </span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-full font-metadata uppercase tracking-widest hover:bg-primary/80 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 w-full sm:w-auto"
          >
            {t.projects}
          </a>


        </div>
      </div>
    </section>
  );
};
