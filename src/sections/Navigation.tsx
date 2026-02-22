import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Approach', href: '#approach' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0D10]/90 backdrop-blur-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className={`text-xl font-semibold tracking-tight transition-colors ${
              isScrolled ? 'text-[#F6F7FA]' : 'text-[#0B0D10]'
            }`}
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Nexcept
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:opacity-70 ${
                  isScrolled ? 'text-[#F6F7FA]' : 'text-[#0B0D10]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className="bg-[#2F8E92] hover:bg-[#267a7d] text-white rounded-full px-6 py-2 text-sm font-medium button-shadow transition-transform hover:scale-105"
            >
              Book a call
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-[#F6F7FA]' : 'text-[#0B0D10]'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#F6F7FA]' : 'text-[#0B0D10]'}`} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[99] bg-[#0B0D10] transition-transform duration-500 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-2xl font-medium text-[#F6F7FA] hover:text-[#2F8E92] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {link.label}
            </a>
          ))}
          <Button
            className="mt-4 bg-[#2F8E92] hover:bg-[#267a7d] text-white rounded-full px-8 py-3 text-lg font-medium"
          >
            Book a call
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
