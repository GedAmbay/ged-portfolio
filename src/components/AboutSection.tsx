import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="relative section-padding">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/20 liquid-blob" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">About Me</h2>

        <div className="glass-panel rounded-2xl p-8 md:p-12 space-y-6">
          <p className="text-foreground/90 text-lg leading-relaxed">
            Through my college journey in Computer Science, I gained a strong foundation in software development and problem-solving, complemented by hands-on OJT experience in AI-powered automation, workflow optimization, and analytics.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Experienced in designing AI agents, integrating AI APIs, and troubleshooting workflows, with practical exposure to web technologies and data analysis. Collaborative, detail-oriented, and eager to learn new tools to deliver high-quality user experiences.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            {["Open-minded", "Critical Thinking", "Active Listener", "Teamwork"].map((skill) => (
              <div key={skill} className="glass-panel-hover rounded-xl p-4 text-center">
                <p className="text-sm font-medium text-foreground">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
