import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Dart", "C#", "JavaScript", "Python"],
  },
  {
    title: "Frameworks",
    skills: ["Flutter", "Next.js"],
  },
  {
    title: "AI & Automation",
    skills: ["Workflow Automation", "AI Agents", "n8n"],
  },
  {
    title: "Analytics & SEO",
    skills: ["Google Analytics 4", "Google Search Console", "SEO Optimization"],
  },
  {
    title: "Tools",
    skills: ["GitHub", "Figma", "Canva"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="relative section-padding">
      <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-accent/20 liquid-blob" style={{ animationDelay: "2s" }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">Technical Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel-hover rounded-2xl p-6"
            >
              <h3 className="font-body text-sm font-semibold tracking-[0.15em] uppercase text-primary mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-sm bg-secondary text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;
