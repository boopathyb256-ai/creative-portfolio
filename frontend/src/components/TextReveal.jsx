import { motion } from "framer-motion";

/**
 * Splits a string into words wrapped in overflow-hidden spans and animates
 * each word rising from below (mask reveal) — used for hero-level headings.
 */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const word = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const TextReveal = ({ text, as = "span", className = "", delay = 0 }) => {
  const Tag = as;
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      animate="show"
      variants={container}
      transition={{ delayChildren: delay }}
      className={`inline-block ${className}`}
    >
      {words.map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden last:mr-0">
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default TextReveal;
