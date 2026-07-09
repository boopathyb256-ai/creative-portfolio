import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/portfolioData";

const ServicesSection = () => {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative w-full bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Services
          </span>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl lg:text-6xl">
            How I can <em className="italic text-neutral-300">help</em>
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
              className={`${service.span} group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] md:p-10`}
              data-testid={`service-card-${i}`}
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-sm text-neutral-500">{service.number}</span>
                <ArrowUpRight
                  className="text-neutral-600 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                  size={20}
                />
              </div>
              <h3 className="mt-8 font-serif text-2xl text-white md:text-3xl">{service.title}</h3>
              <p className="mt-3 max-w-md text-sm text-neutral-500 md:text-base">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
