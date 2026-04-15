import { motion } from "motion/react";

const experiences = [
  {
    role: "Creative Lead",
    company: "Design Collective",
    period: "2021 — Present",
  },
  {
    role: "Senior UX Architect",
    company: "Vortex Digital",
    period: "2018 — 2021",
  },
];

export default function Experience() {
  return (
    <div className="glass p-6 rounded-[20px]">
      <span className="text-[11px] font-bold uppercase tracking-[2px] text-primary mb-6 block">Experience</span>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="timeline-item"
          >
            <h4 className="text-[14px] font-bold mb-0.5">{exp.role}</h4>
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
              {exp.company} • {exp.period}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

