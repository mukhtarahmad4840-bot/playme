import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass p-8 md:p-12 rounded-[2.5rem]"
    >
      <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-4 block">Get in Touch</span>
          <h2 className="text-3xl font-bold mb-6 tracking-tight">
            Let's build something <br />
            <span className="text-muted-foreground">extraordinary.</span>
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Available for freelance inquiries and creative collaborations.
          </p>
        </div>

        <form className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <Input placeholder="Name" className="bg-white/5 border-white/10 h-14 rounded-2xl focus-visible:ring-primary/50" />
            <Input placeholder="Email" className="bg-white/5 border-white/10 h-14 rounded-2xl focus-visible:ring-primary/50" />
          </div>
          <Textarea placeholder="Tell me about your project..." className="bg-white/5 border-white/10 min-h-[120px] rounded-2xl focus-visible:ring-primary/50 resize-none" />
          <Button className="w-full h-14 rounded-2xl text-sm font-bold uppercase tracking-wider">
            Send Message
          </Button>
        </form>
      </div>
    </motion.div>
  );
}

