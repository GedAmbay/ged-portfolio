import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="relative section-padding">
      <div className="absolute top-10 left-1/2 w-72 h-72 rounded-full bg-primary/15 liquid-blob" style={{ animationDelay: "3s" }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient">Get In Touch</h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-md mx-auto">
          Interested in working together? Let's connect.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="mailto:ambaygedmico@gmail.com"
            className="glass-panel-hover rounded-xl px-8 py-4 text-foreground font-medium hover:text-primary transition-colors"
          >
            ambaygedmico@gmail.com
          </a>
          <a
            href="tel:+639951177682"
            className="glass-panel-hover rounded-xl px-8 py-4 text-foreground font-medium hover:text-primary transition-colors"
          >
            +63 995 117 7682
          </a>
        </div>

        <p className="text-muted-foreground text-sm mt-16">
          © 2026 Ged Ambay. Built with passion.
        </p>
      </motion.div>
    </section>
  );
};

export default ContactSection;
