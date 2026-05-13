import { Share2, MessageCircle, Users, Play } from 'lucide-react';

const footerLinks = {
  Company: ['About Radhey Constructions', 'Our Team', 'Careers', 'News & Press', 'Awards'],
  Homes: ['Apartments', 'Villas', 'Manors', 'All Projects', 'Site Map'],
  Services: ['Property Care', 'Rental Management', 'Interior Design', 'Legal Assistance'],
  Support: ['FAQs', 'Terms & Conditions', 'Privacy Policy', 'Cookie Policy', 'Contact Us'],
};

const socials = [
  { Icon: Share2, label: 'Instagram', href: '#' },
  { Icon: MessageCircle, label: 'Facebook', href: '#' },
  { Icon: Users, label: 'LinkedIn', href: '#' },
  { Icon: Play, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Top Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <span className="font-serif text-3xl font-light tracking-widest text-white">RADHEY CONSTRUCTIONS</span>
                <p className="text-primary-light text-[9px] tracking-[0.35em] uppercase font-body mt-1">Homes in Goa</p>
              </div>
              <p className="font-body text-xs text-white/50 leading-loose max-w-xs mb-8">
                Building dream homes in North Goa with over a decade of experience,
                1,000+ homes delivered, and an unwavering commitment to quality and
                sustainable development.
              </p>
              {/* Socials */}
              <div className="flex items-center gap-4">
                {socials.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors duration-300"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([group, links]) => (
              <div key={group}>
                <h4 className="font-body text-[10px] tracking-[0.25em] uppercase text-primary-light font-medium mb-5">
                  {group}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="font-body text-xs text-white/50 hover:text-white transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Awards / Logos strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
          <div className="flex flex-wrap items-center gap-8 justify-center lg:justify-start">
            <p className="font-body text-[9px] tracking-[0.3em] uppercase text-white/30 mr-4">As Featured In</p>
            {['Architectural Digest', 'Condé Nast', 'Forbes India', 'The Economic Times', 'Homegrown'].map((pub) => (
              <span key={pub} className="font-serif text-white/25 text-sm italic hover:text-white/60 transition-colors cursor-pointer">
                {pub}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-[10px] text-white/30 tracking-wide">
          © {new Date().getFullYear()} Radhey Constructions Pvt. Ltd. All rights reserved. RERA Registered.
        </p>
        <div className="flex items-center gap-6">
          {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((item) => (
            <a key={item} href="#" className="font-body text-[10px] text-white/30 hover:text-white/70 transition-colors tracking-wide">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
