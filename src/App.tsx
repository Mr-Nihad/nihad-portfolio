import { motion, type Variants } from "framer-motion";
import Starfield from "./Starfield";
import { FaInstagram } from "react-icons/fa";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const skills = [
  { name: "Flutter", icon: "💙" },
  { name: "NestJS", icon: "🟥" },
  { name: "Node.js", icon: "🟩" },
  { name: "Prisma", icon: "🔺" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "JWT Auth", icon: "🔐" },
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "⚡" },
  { name: "C#", icon: "🟣" },
  { name: "C++", icon: "⚙️" },
  { name: "Digital Image Processing", icon: "🖼️" },
];

const projects = [
  { title: "Production-Ready Backend System", img: "/projects/backend.jpg" },
  { title: "Secure Authentication Architecture", img: "/projects/security.jpg" },
  { title: "Scalable Mobile Application", img: "/projects/mobile.jpg" },
];

export default function App() {
  return (
    <div className="min-h-screen relative text-white">
      <div className="bg-nebula" />
      <Starfield />
      <div className="vignette" />

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-14 space-y-10">
        {/* HERO */}
        <motion.section
          className="glass glassShadow p-6 md:p-10"
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
  Hi, I&apos;m{" "}
  <span className="nameGlow">Nihad</span> <span className="opacity-90">👋</span>
</h1>

              <div className="mt-4 space-y-2 text-white/80">
               <p>Flutter & Backend Developer</p>
  <p className="text-white/60 text-sm">
    Future Full-Stack Developer 🚀
  </p>

              </div>

              <div className="mt-7 flex gap-3">
                <a href="#projects" className="btnPrimary px-5 py-2.5 rounded-xl hover:opacity-95 transition">
                  View My Work
                </a>
                <a href="#contact" className="btnGhost px-5 py-2.5 rounded-xl hover:bg-white/10 transition">
                  Contact Me
                </a>
              </div>
            </div>

            {/* hero image */}
            <div className="relative">
              <div className="heroArt">
  <img src="/hero.png" alt="Hero" className="heroImg" />

  {/* العناصر الطايرة */}
  <div className="floatChip" style={{ top: 40, left: 30 }}>const jwt = "secure";</div>
  <div className="floatChip" style={{ top: 90, right: 25 }}>prisma.user.findMany()</div>
  <div className="floatChip" style={{ bottom: 55, left: 70 }}>flutter build apk</div>
</div>
            </div>
          </div>
        </motion.section>

        {/* ABOUT + SKILLS */}
        <motion.section
          className="grid lg:grid-cols-2 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div className="glass glassShadow p-6 md:p-7" variants={fadeUp}>
            <h2 className="sectionTitle text-xl md:text-2xl">About Me</h2>
        <p className="mt-4 text-white/75 leading-relaxed">
I build secure and scalable applications with a strong focus on backend architecture and mobile development.
</p>

<p className="mt-3 text-white/75 leading-relaxed">
As a Teaching Assistant at Akre College for nearly two years, I combine academic knowledge with real-world development experience.
</p>

<p className="mt-3 text-white/75 leading-relaxed">
My mission is to solve real-world problems through technology, with a special focus on creating digital solutions for the Kurdish community.
</p>

<p className="mt-3 text-white/75 leading-relaxed">
Currently expanding into Full-Stack development while building impactful and production-ready applications.
</p>
          </motion.div>

          <motion.div className="glass glassShadow  p-6 md:p-7" variants={fadeUp}>
            <h2 className="sectionTitle text-xl md:text-2xl">My Skills</h2>
            <div className="mt-5 grid sm:grid-cols-2 gap-4">
              {skills.map((s) => (
                <div key={s.name} className="glass glassShadow rounded-2xl px-4 py-3 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="text-lg">{s.icon}</div>
                    <div className="font-semibold text-white/90">{s.name}</div>
                    <div className="ml-auto w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* divider like image */}
        <div className="dividerLine" />

        {/* PROJECTS */}
        <motion.section
          id="projects"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.h2 className="sectionTitle text-xl md:text-2xl" variants={fadeUp}>
  Learning & Building
</motion.h2>

          <div className="mt-6 grid md:grid-cols-3 gap-5">
            {projects.map((p) => (
              <motion.div
                key={p.title}
                className="glass glassShadow  rounded-2xl overflow-hidden"
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <div className="relative h-44 overflow-hidden rounded-t-2xl">
  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 via-sky-500/30 to-purple-600/40" />
  <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
</div>
                {/* <div className="relative h-44">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                  <div className="w-full h-full bg-gradient-to-br from-indigo-600/40 to-sky-400/30" />
                  <div className="absolute inset-0 projectOverlay" />
                </div> */}

                <div className="p-5">
                  <div className="font-semibold text-white/95">{p.title}</div>
                 <button className="mt-4 w-full btnGhost px-4 py-2 rounded-xl hover:bg-white/10 transition">
Under Development
</button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* divider */}
        <div className="dividerLine" />

        {/* JOURNEY */}
        <motion.section variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.div className="text-center text-white/80 font-semibold tracking-wide" variants={fadeUp}>
            My Journey
          </motion.div>

          <motion.div className="mt-6 glass glassShadow  p-6 md:p-7" variants={fadeUp}>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/15" />

              <div className="space-y-10">
                {[
                 { year: "2023", text: "Graduated in Computer Science" },
  { year: "2025", text: "Teaching Assistant at Akre College" },
  { year: "2026", text: "Learning Full Application Development (Frontend & Backend)" },
  { year: "2026", text: "Using AI tools to accelerate learning and productivity 🚀" },
                ].map((j) => (
                  <motion.div key={j.year} className="grid grid-cols-2 items-center" variants={fadeUp}>
                    <div className="text-right pr-8 text-white/90 font-semibold">{j.year}</div>
                    <div className="relative pl-8 text-white/70">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-indigo-400 shadow-[0_0_25px_rgba(99,102,241,.55)]" />
                      {j.text}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* divider */}
        <div className="dividerLine" />

        {/* CONTACT */}
        <motion.section id="contact" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <div className="glass glassShadow  p-6 md:p-7 text-center">
            <div className="text-white/80 font-semibold tracking-wide">Get in Touch</div>

<div className="mt-5 flex flex-wrap gap-3 justify-center text-white/80">

  
  {/* <a
    href="tel:+9647XXXXXXXXX"
    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
  >
    📱 Korek: +964 7XX XXX XXXX
  </a>


  <a
    href="tel:+9647YYYYYYYYY"
    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
  >
    📱 Asiacell: +964 7YY YYY YYYY
  </a> */}

   {/* Gmail */}
  <a
    href="mailto:nihadharkii20@gmail.com"
    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
  >
    ✉️ nihadharkii20@gmail.com
  </a>

  {/* Instagram */}
  <a
  href="https://instagram.com/nihad_harkii"
  target="_blank"
  rel="noreferrer"
  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition flex items-center gap-2"
>
  <FaInstagram className="text-pink-500 text-lg" />
  @nihad_harkii
</a>

</div>

            <motion.button
              className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-2xl btnPrimary hover:opacity-95 transition"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
               Let&apos;s Build Something Useful 🚀
              
            </motion.button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}