import { motion } from "motion/react";

const projects = [
  {
    title: "Aura Stream",
    category: "Entertainment Platform",
    year: "2024",
    image: "https://picsum.photos/seed/aura/800/600",
  },
  {
    title: "Nexus UI Kit",
    category: "FinTech Design System",
    year: "Case Study",
    image: "https://picsum.photos/seed/nexus/800/600",
    gradient: "linear-gradient(135deg, #1E1B4B, #0F172A)",
  },
];

export default function Projects() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="relative aspect-[1.4/1] rounded-[16px] overflow-hidden border border-white/10 group cursor-pointer"
          style={{ background: project.gradient || "#111827" }}
        >
          {/* Background Image with Overlay */}
          {!project.gradient && (
            <img 
              src={project.image} 
              alt={project.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent z-10" />
          
          {/* Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
            <div className="absolute top-4 right-4 px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider">
              {project.year}
            </div>
            <h3 className="text-xl font-bold mb-1">{project.title}</h3>
            <p className="text-[13px] text-muted-foreground">{project.category}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

