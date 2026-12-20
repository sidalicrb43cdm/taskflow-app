"use client";

import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  // اللغة الافتراضية (الفرنسية)
  const [lang, setLang] = useState("fr");

  // القاموس ديال اللغات
  const t = {
    fr: {
      available: "Disponible pour freelance",
      hello: "Bonjour, je suis",
      role: "Développeur Full Stack & Architecte SaaS",
      desc: "Je crée des applications web performantes et des backends scalables en utilisant Next.js, FastAPI, et Supabase.",
      github: "Voir GitHub",
      talk: "Parlons-en 🚀",
      projects: "Projets à la une",
      alublDesc: "Système complet de gestion de transport (API + Web + Mobile).",
      taskflowDesc: "Application moderne de gestion de tâches.",
    },
    ar: {
      available: "متاح للعمل الحر",
      hello: "مرحباً، أنا",
      role: "مطور فول ستاك ومهندس SaaS",
      desc: "أقوم ببناء تطبيقات ويب عالية الأداء وأنظمة خلفية قابلة للتطوير باستخدام Next.js و FastAPI و Supabase.",
      github: "زيارة GitHub",
      talk: "لنتحدث 🚀",
      projects: "مشاريع مميزة",
      alublDesc: "نظام إدارة نقل متكامل (API + ويب + موبايل).",
      taskflowDesc: "تطبيق حديث لإدارة المهام.",
    },
    en: {
      available: "Available for freelance",
      hello: "Hello, I am",
      role: "Full Stack Developer & SaaS Architect",
      desc: "I build high-performance web applications and scalable backends using Next.js, FastAPI, and Supabase.",
      github: "View GitHub",
      talk: "Let us Talk 🚀",
      projects: "Featured Projects",
      alublDesc: "Complete transport management system (API + Web + Mobile).",
      taskflowDesc: "Modern task management application.",
    }
  };

  // تحديد النصوص على حساب اللغة المختارة
  const text = t[lang as keyof typeof t];

  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-8 relative overflow-hidden font-sans">
      
      {/* أزرار تبديل اللغة */}
      <div className="absolute top-6 right-6 z-50 flex gap-2">
        {["ar", "fr", "en"].map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-3 py-1 rounded-md text-sm font-bold transition-all ${
              lang === l ? "bg-cyan-500 text-black" : "bg-white/10 text-gray-300 hover:bg-white/20"
            }`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>

      {/* تأثير الشبكة (Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      {/* أضواء النيون فالخلفية */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-[120px] animate-pulse"></div>

      <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
        
        {/* بادج صغير فوق */}
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium tracking-wide">
          🟢 {text.available}
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight">
          {text.hello} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500">
            Sidalí Bouda
          </span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-light text-gray-400 mb-8">
          {text.role}
        </h2>
        
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          {text.desc}
        </p>

        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a 
            href="https://github.com/sidalicrb43cdm" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-lg overflow-hidden transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <FaGithub /> {text.github}
          </a>
          
          <a 
            href="mailto:boudasidali43@gmail.com" 
            className="group relative px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-lg overflow-hidden transition-all hover:bg-white/5 hover:border-cyan-400 flex items-center justify-center gap-2"
          >
            <FaEnvelope /> {text.talk}
          </a>
        </div>

        {/* قسم المشاريع */}
        <div className="w-full">
          <h3 className="text-2xl font-bold mb-6 text-gray-200 text-left border-b border-gray-800 pb-2">{text.projects}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            
            {/* المشروع 1: AluBL */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-cyan-500/50 transition-colors">
              <h4 className="text-xl font-bold text-white mb-2">AluBL SaaS Platform</h4>
              <p className="text-gray-400 text-sm mb-4">
                {text.alublDesc}
              </p>
              <div className="flex gap-2 text-xs text-cyan-400 font-mono">
                <span>Python</span> • <span>FastAPI</span> • <span>Flutter</span>
              </div>
            </div>

            {/* المشروع 2: TaskFlow */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-fuchsia-500/50 transition-colors">
              <h4 className="text-xl font-bold text-white mb-2">TaskFlow App</h4>
              <p className="text-gray-400 text-sm mb-4">
                {text.taskflowDesc}
              </p>
              <div className="flex gap-2 text-xs text-fuchsia-400 font-mono">
                <span>Next.js</span> • <span>React</span> • <span>Tailwind</span>
              </div>
            </div>

          </div>
        </div>

        {/* LinkedIn */}
        <div className="flex gap-8 justify-center mt-16">
          <a href="https://www.linkedin.com/in/sidali-bouda-3002613a7/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors text-3xl" title="LinkedIn">
            <FaLinkedin />
          </a>
        </div>

      </div>
    </main>
  );
}