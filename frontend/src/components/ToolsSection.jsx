import Marquee from "react-fast-marquee";
import { TOOLS } from "@/data/portfolioData";

const ToolsSection = () => {
  return (
    <section
      id="tools"
      data-testid="tools-section"
      className="relative w-full overflow-hidden bg-[#030303] py-24 md:py-40"
    >
      <div className="mx-auto mb-14 max-w-7xl px-6 md:px-10">
        <span className="text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm">
          Toolkit
        </span>
        <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tighter text-[#FAFAFA] md:text-6xl lg:text-7xl">
          Tools &amp; <em className="italic text-white/60">Technologies</em>
        </h2>
      </div>

      <div className="border-y border-white/10 py-8">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {TOOLS.map((tool) => (
            <div key={tool} className="mx-6 flex items-center gap-6" data-testid={`tool-item-${tool.toLowerCase().replace(/\s+/g, "-")}`}>
              <span className="font-serif text-3xl text-white/30 transition-colors duration-300 hover:text-white md:text-4xl">
                {tool}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default ToolsSection;
