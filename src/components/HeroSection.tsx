import { motion } from "framer-motion";
import personalpic from "@/assets/personalpic.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Liquid blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary liquid-blob" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-accent liquid-blob" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-primary/50 liquid-blob" style={{ animationDelay: "5s" }} />

      <div className="relative z-10 w-full section-padding flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-6"
        >
          <nav className="flex items-center gap-8 mb-12">
            <span className="font-display text-lg font-semibold tracking-wide text-foreground">G/A</span>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Projects</a>
            <a href="#experience" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Experience</a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>

          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            <span className="text-foreground">Ged</span>
            <br />
            <span className="text-foreground">Ambay</span>
            <span className="text-gradient">,</span>
          </h1>

          <p className="text-muted-foreground text-lg max-w-md leading-relaxed mt-8">
            Aspiring Product Support Analyst, AI & Workflow Automation enthusiast. Computer Science student with hands-on experience in building intelligent solutions.
          </p>

          <div className="flex items-center gap-3 pt-6">
            <div className="w-0.5 h-12 bg-primary" />
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-foreground">By Hardwork & Determination</p>
              <p className="text-xs text-muted-foreground mt-1">Computer Science · Central Philippine University</p>
            </div>
          </div>
        </motion.div>

        {/* Right - Photo */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex-1 flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Purple accent shape behind photo */}
            <div className="absolute -top-8 -right-8 w-80 h-[500px] bg-primary/40 rounded-lg" />
            <img
              src={personalpic}
              alt="Ged Ambay"
              className="relative z-10 w-72 md:w-80 h-auto object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
