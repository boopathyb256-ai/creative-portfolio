import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/portfolioData";
import SpotlightCard from "@/components/SpotlightCard";

const ServicesSection = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative w-full bg-[#030303] py-24 md:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-white/50 md:text-sm">
            Services
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tighter text-[#FAFAFA] md:text-6xl lg:text-7xl">
            How I can <em className="italic text-white/60">help</em>
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className={service.span}
            >
              <SpotlightCard
                className="group h-full rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/15 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] md:p-12"
                data-testid={`service-card-${i}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-serif text-sm text-white/40">{service.number}</span>
                  <ArrowUpRight
                    className="text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                    size={20}
                  />
                </div>
                <h3 className="mt-8 font-serif text-2xl text-[#FAFAFA] md:text-3xl">{service.title}</h3>
                <p className="mt-3 max-w-md text-sm text-white/50 md:text-base">
                  {service.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
