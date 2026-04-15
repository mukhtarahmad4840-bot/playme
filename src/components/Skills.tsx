import { motion } from "motion/react";

const skills = [
  "Product Strategy",
  "Motion Design",
  "Visual Identity",
  "Full-stack Dev",
  "Art Direction",
];

export default function Skills() {
  return (
    <div className="glass p-6 rounded-[20px]">
      <span className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6 block">Skills & Services</span>
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill, index) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="skill-tag"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

