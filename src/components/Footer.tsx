import {
  ArrowUpRight,
  Github as GithubIcon,
  Linkedin as LinkedinIcon,
  Mail as MailIcon,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Selected work", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Back to top", href: "#top" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "GitHub", href: siteConfig.githubUrl, external: true },
      { label: "LinkedIn", href: siteConfig.linkedinUrl, external: true },
      { label: "WhatsApp", href: `https://wa.me/${siteConfig.whatsappNumber}`, external: true },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="relative z-10 bg-[#fff4c4] px-4 py-8 text-[#fff6c8] sm:px-8 sm:py-12">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[1.5rem] bg-[#241818] px-6 pt-8 sm:rounded-[2rem] sm:px-10 sm:pt-10 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#fff_0.6px,transparent_0.7px)] [background-size:5px_5px]" />
        <div className="relative z-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr_1.3fr]">
          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#fff19b]">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {footerGroups[0].links.map((link) => (
                <li key={link.label}><a href={link.href} className="text-xs text-white/65 transition-colors hover:text-white">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#fff19b]">Connect</h2>
            <ul className="mt-4 space-y-2.5">
              {footerGroups[1].links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined} className="group inline-flex items-center gap-1 text-xs text-white/65 transition-colors hover:text-white">
                    {link.label}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#fff19b]">Details</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-white/65">
              <li>{siteConfig.location}</li>
              <li>{siteConfig.role}</li>
              <li>© {currentYear} {siteConfig.name}</li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#fff19b]">Have a project?</h2>
            <p className="mt-4 max-w-xs text-xs leading-5 text-white/60">{siteConfig.availability}</p>
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-10 items-center justify-between gap-8 rounded-full bg-[#fff8e6] px-4 text-xs font-medium text-[#241818] transition-colors hover:bg-[#fff19b]">
              Chat on WhatsApp<ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="mt-4 flex gap-3">
              <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-[#fff19b]/80 transition-colors hover:text-white"><GithubIcon className="h-4 w-4" /></a>
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-[#fff19b]/80 transition-colors hover:text-white"><LinkedinIcon className="h-4 w-4" /></a>
              <a href={`mailto:${siteConfig.contactEmail}`} aria-label="Email" className="text-[#fff19b]/80 transition-colors hover:text-white"><MailIcon className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="relative mt-12 border-t border-white/10 pt-5 sm:mt-16 sm:pt-7">
          <div className="pointer-events-none absolute left-1/2 top-0 z-20 flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] flex-col items-center justify-center rounded-full border-[5px] border-[#241818] bg-[#fff19b] text-center text-[0.48rem] font-bold uppercase leading-tight tracking-[0.12em] text-[#241818] sm:h-24 sm:w-24 sm:text-[0.56rem]">
            <span>{siteConfig.role}</span>
            <span className="my-1 text-base leading-none">✳</span>
            <span>{siteConfig.location}</span>
          </div>
          <p aria-label={siteConfig.name} className="select-none whitespace-nowrap text-center text-[clamp(3.4rem,17.2vw,15rem)] font-black uppercase leading-[0.78] tracking-[-0.095em] text-[#fff8e6]">
            GODWIN
          </p>
          <div className="flex justify-between pb-4 pt-5 text-[0.55rem] font-medium uppercase tracking-[0.16em] text-white/45 sm:pb-5 sm:pt-7">
            <span>Full-stack developer</span>
            <a href="#top" className="transition-colors hover:text-white">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
