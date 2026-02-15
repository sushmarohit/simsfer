import { Mail, MapPin, Phone } from 'lucide-react';

const FOOTER_LINKS = {
  Product: [
    { label: 'Countries', href: '#hero' },
    { label: 'Plans', href: '#hero' },
    { label: 'Coverage', href: '#coverage' },
    { label: 'Pricing', href: '#hero' },
  ],
  Company: [
    { label: 'About us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  Support: [
    { label: 'Help centre', href: '#support' },
    { label: 'Contact', href: '#' },
    { label: 'Device compatibility', href: '#support' },
    { label: 'FAQs', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#hero" className="inline-block focus:outline-none focus:ring-2 focus:ring-primary-500 rounded" aria-label="Simsfer home">
              <img src="/logos/logo.svg" alt="Simsfer" className="h-8 w-auto brightness-0 invert" width={140} height={36} />
            </a>
            <p className="mt-4 max-w-sm text-sm">
              Global eSIM marketplace. Buy data plans for 150+ countries. Instant activation, no physical SIM.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a href="mailto:hello@simsfer.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" aria-hidden />
                hello@simsfer.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden />
                London, UK
              </span>
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden />
                +44 20 7946 0958
              </span>
            </div>
          </div>
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {heading}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Simsfer. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
