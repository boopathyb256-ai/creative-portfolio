import Marquee from "react-fast-marquee";
import { TOOLS } from "@/data/portfolioData";

const ToolsSection = () => {
  return (
    <section
      id="tools"
      data-testid="tools-section"
      className="relative w-full overflow-hidden bg-black py-24 md:py-32"
    >
      <div className="mx-auto mb-14 max-w-7xl px-6 md:px-10">
        <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
          Toolkit
        </span>
        <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
          Tools &amp; <em className="italic text-neutral-300">Technologies</em>
        </h2>
      </div>

      <div className="border-y border-white/10 py-8">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {TOOLS.map((tool) => (
            <div key={tool} className="mx-6 flex items-center gap-6" data-testid={`tool-item-${tool.toLowerCase().replace(/\s+/g, "-")}`}>
              <span className="font-serif text-3xl text-neutral-600 transition-colors duration-300 hover:text-white md:text-4xl">
                {tool}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-700" />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default ToolsSection;
