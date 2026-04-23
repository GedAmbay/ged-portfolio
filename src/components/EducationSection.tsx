import { motion } from "framer-motion";

const education = [
  { degree: "Bachelor of Science in Computer Science", school: "Central Philippine University", period: "2022 – Present" },
  { degree: "Senior High School", school: "Central Philippine University", period: "2020 – 2022" },
  { degree: "Junior High School", school: "Pandan Bay Institute, Inc.", period: "2016 – 2020" },
];

const EducationSection = () => {
  return (
    <section id="education" className="relative section-padding">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">Education</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-panel-hover rounded-2xl p-6"
            >
              <span className="text-xs text-primary font-semibold tracking-wider uppercase">{edu.period}</span>
              <h3 className="font-display text-lg font-bold text-foreground mt-3 mb-2">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm">{edu.school}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default EducationSection;
