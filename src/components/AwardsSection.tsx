import { motion } from "framer-motion";

const AwardsSection = () => {
  return (
    <section className="relative section-padding">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-12 text-gradient">Awards</h2>

        <div className="glass-panel-hover rounded-2xl p-8">
          <span className="text-xs text-primary font-semibold tracking-wider uppercase">November 2025</span>
          <h3 className="font-display text-2xl font-bold text-foreground mt-3 mb-2">Best Food Systems Innovation</h3>
          <p className="text-muted-foreground leading-relaxed">
            Central Launch 2.0: Western Visayas Startup Hackathon winner for Best Food Systems Innovation (MapaKaon). Held on November 27–28, 2025 at Central Philippine University.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default AwardsSection;
