import { Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#" },
    { label: "Personas", href: "#personas" },
    { label: "Pricing", href: "#pricing" },
    { label: "Red Team Mode", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#1F2330] pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/logo.svg" alt="Rehearz" className="h-9 w-9" />
              <span className="text-2xl font-bold text-[#F0F2FF] tracking-tight leading-none">
                Rehearz
              </span>
            </div>
            <p className="text-sm text-[#4A5068] mb-4">Your AI stage coach.</p>
            <div className="flex gap-3">
              <a
                href="#"
                className="text-[#4A5068] hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="text-[#4A5068] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-[#F0F2FF] mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#4A5068] hover:text-[#8B92A9] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-[#F0F2FF] mb-4">Contact</h4>
            <a
              href="mailto:hello@rehearz.io"
              className="text-sm text-[#4A5068] hover:text-[#8B92A9] transition-colors"
            >
              hello@rehearz.io
            </a>
            <p className="mt-4 text-xs text-[#4A5068] leading-relaxed">
              Built for founders, AEs, and anyone who presents for a living.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1F2330] pt-6 text-center">
          <p className="text-xs text-[#4A5068]">
            © 2026 Rehearz.io · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
