import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-sm font-bold tracking-widest uppercase text-primary mb-4">The Story</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
            Passionate about the <br />
            <span className="text-muted-foreground">intersection of art & code.</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              With over 8 years of experience in the digital space, I've helped brands transform their vision into immersive online experiences. My approach combines technical precision with a deep understanding of visual storytelling.
            </p>
            <p>
              I believe that every pixel should serve a purpose and every interaction should feel natural. I specialize in building high-end portfolios, creative landing pages, and complex web applications that don't just work—they inspire.
            </p>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass p-4">
            <img 
              src="https://picsum.photos/seed/creator/800/800" 
              alt="About Me" 
              className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 glass p-8 rounded-2xl hidden lg:block">
            <div className="text-4xl font-bold mb-1">8+</div>
            <div className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Years Experience</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
