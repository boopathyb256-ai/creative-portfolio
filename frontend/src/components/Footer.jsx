import { ArrowUpRight } from "lucide-react";
import { PROFILE, NAV_LINKS } from "@/data/portfolioData";

const Footer = () => {
  return (
    <footer
      data-testid="footer"
      className="relative w-full border-t border-white/10 bg-black pt-20"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <button
          data-testid="footer-cta-button"
          onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          className="group block w-full text-left"
        >
          <h2 className="font-serif text-[13vw] leading-none tracking-tighter text-white transition-colors duration-300 group-hover:text-neutral-400 sm:text-[10vw] md:text-[8vw]">
            Let's Talk<span className="italic">.</span>
          </h2>
        </button>

        <div className="mt-12 flex flex-col gap-10 border-t border-white/10 py-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-serif text-xl text-white">Boopathy M.</p>
            <p className="mt-1 text-sm text-neutral-500">Multidisciplinary Designer</p>
          </div>

          <ul className="flex flex-col gap-2 md:flex-row md:gap-8">
            {NAV_LINKS.slice(1).map((link) => (
              <li key={link.href}>
                <button
                  data-testid={`footer-link-${link.label.toLowerCase()}`}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm text-neutral-500 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`footer-social-${social.label.toLowerCase()}`}
                className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors duration-200 hover:text-white"
              >
                {social.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-neutral-600 md:flex-row">
          <p>© {new Date().getFullYear()} Boopathy M. All rights reserved.</p>
          <p>Designed &amp; built with intention.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
