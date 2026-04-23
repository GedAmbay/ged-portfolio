import { motion } from "framer-motion";

const experiences = [
  {
    role: "AI Automation & Workflow Intern (OJT)",
    company: "Callbox Inc. — Iloilo",
    period: "January 2026 – Present",
    points: [
      "Designed and implemented automated workflows using n8n to streamline internal operations.",
      "Integrated AI APIs such as OpenAI and Gemini to build intelligent automation and AI agents.",
      "Monitored website performance using Google Analytics 4 and Google Search Console.",
      "Conducted SEO analysis and implemented improvements to increase search visibility.",
    ],
  },
  {
    role: "CCS Tech Support",
    company: "MIRU Systems CO., LTD",
    period: "May 2025",
    points: [
      "Provided technical support for Consolidation and Canvassing System during the 2025 National and Local Elections.",
      "Assisted in troubleshooting system issues to ensure smooth real-time election reporting.",
    ],
  },
  {
    role: "DEVCON Volunteer",
    company: "DEVCON Kids Iloilo Launch",
    period: "October 2023",
    points: [
      "Provided volunteer service at SM City Iloilo Event Center for the DEVCON Kids Iloilo Launch.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative section-padding">
      <div className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-accent/15 liquid-blob" style={{ animationDelay: "1s" }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">Experience</h2>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-panel-hover rounded-2xl p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-primary text-sm font-medium">{exp.company}</p>
                </div>
                <span className="text-muted-foreground text-sm mt-2 md:mt-0">{exp.period}</span>
              </div>
              <ul className="space-y-2">
                {exp.points.map((point, j) => (
                  <li key={j} className="text-muted-foreground text-sm leading-relaxed flex gap-2">
                    <span className="text-primary mt-1.5 shrink-0">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ExperienceSection;
