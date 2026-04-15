export default function Footer() {
  return (
    <footer className="glass p-6 rounded-[20px] flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-4 text-[12px]">
        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981]" />
        Available for freelance inquiries
      </div>
      
      <div className="flex items-center gap-8">
        <a href="#" className="text-[12px] text-muted-foreground hover:text-foreground uppercase tracking-wider transition-colors">Twitter</a>
        <a href="#" className="text-[12px] text-muted-foreground hover:text-foreground uppercase tracking-wider transition-colors">Dribbble</a>
        <a href="#" className="text-[12px] text-muted-foreground hover:text-foreground uppercase tracking-wider transition-colors">LinkedIn</a>
      </div>

      <div className="text-[12px] font-medium">
        hello@play-me.app
      </div>
    </footer>
  );
}

