import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Homes', href: '#homes' },
  { label: 'Hospitality', href: '#hospitality' },
  { label: 'Living', href: '#living' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'nav-white' : 'nav-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <div className="flex flex-col items-start">
            <span
              className={`font-serif text-3xl font-light tracking-widest transition-colors duration-300 ${
                scrolled ? 'text-dark' : 'text-white'
              }`}
            >
              RADHEY CONSTRUCTIONS
            </span>
            <span
              className={`text-[9px] tracking-[0.35em] uppercase font-body transition-colors duration-300 ${
                scrolled ? 'text-primary' : 'text-primary-light'
              }`}
            >
              Homes in Goa
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`text-[11px] tracking-[0.18em] uppercase font-body font-medium transition-colors duration-300 hover:text-primary ${
                  scrolled ? 'text-dark' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Enquire Button */}
        <a
          href="#contact"
          className="hidden lg:block bg-primary text-white text-[10px] tracking-[0.2em] uppercase font-body font-medium px-6 py-3 hover:bg-primary-dark transition-colors duration-300"
        >
          Enquire
        </a>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden transition-colors duration-300 ${scrolled ? 'text-dark' : 'text-white'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-screen py-4' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col items-center gap-5 pb-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[11px] tracking-[0.2em] uppercase font-body font-medium text-dark hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="bg-primary text-white text-[10px] tracking-[0.2em] uppercase font-body font-medium px-6 py-3 hover:bg-primary-dark transition-colors"
            >
              Enquire
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
