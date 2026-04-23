import { motion } from "framer-motion";

const projects = [
  {
    title: "Deception Detector",
    tag: "Thesis",
    description:
      "An NLP-driven fact-checking system that verifies claims from social media against credible Philippine news sources. Generates Real or Fake verdicts with confidence scores and justifications.",
  },
  {
    title: "MapaKaon",
    tag: "Startup",
    description:
      "A Flutter-based progressive web app that digitizes restaurant services and enhances food discovery in Iloilo City. Uses Firebase Firestore for real-time data and OpenStreetMap for navigation.",
  },
  {
    title: "ShopSmart",
    tag: "Case Study",
    description:
      "A comprehensive ecommerce platform with product browsing, cart management, and secure checkout. Demonstrates full-stack web development including database design and user authentication.",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative section-padding">
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/15 liquid-blob" style={{ animationDelay: "4s" }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-5xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel-hover rounded-2xl p-8 flex flex-col"
            >
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-primary mb-3">
                {project.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
