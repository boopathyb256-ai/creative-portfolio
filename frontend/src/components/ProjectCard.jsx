import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Editorial project card with dramatic slow-zoom hover and a
 * cursor-following "View Project" badge instead of a static icon.
 */
const ProjectCard = ({ project, span, aspect, onOpen, index }) => {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={span}
    >
      <div
        ref={ref}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={handleMove}
        onClick={() => onOpen(project)}
        className="group relative cursor-pointer"
        data-testid={`project-card-${project.id}`}
      >
        <div className={`relative ${aspect} max-h-[80vh] overflow-hidden rounded-2xl border border-white/10`}>
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover grayscale-[60%] transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-[#030303]/10 transition-opacity duration-500 group-hover:bg-[#030303]/0" />

          <AnimatePresence>
            {hover && (
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                style={{ left: pos.x, top: pos.y }}
                className="pointer-events-none absolute z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/20 bg-[#030303]/70 text-center backdrop-blur-md"
                aria-hidden="true"
              >
                <span className="text-[10px] uppercase tracking-[0.15em] text-white">
                  View
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-white">
                  Project
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-start justify-between transition-transform duration-300 group-hover:translate-x-1.5">
          <div>
            <h3 className="font-serif text-xl text-[#FAFAFA] md:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-white/50">{project.category}</p>
          </div>
          <span className="text-xs uppercase tracking-wide text-white/40">{project.year}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
