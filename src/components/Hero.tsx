import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="glass p-8 rounded-[20px] flex-1 flex flex-col justify-center"
    >
      <h1 className="text-[52px] leading-[0.95] font-[800] mb-6 tracking-tight text-gradient">
        Building digital<br />narratives.
      </h1>
      
      <p className="text-[15px] text-muted-foreground leading-relaxed mb-8">
        A multidisciplinary design studio focused on cinematic user experiences and nightly professional aesthetics. Crafting products that resonate.
      </p>
      
      <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-6 font-semibold text-[13px] uppercase tracking-wider w-fit">
        Start Project
      </Button>
    </motion.div>
  );
}

