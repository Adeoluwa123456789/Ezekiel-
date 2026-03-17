import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Linkedin, Facebook, Mail, ArrowUp, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Books', href: '#books' },
  { label: 'Speaking', href: '#speaking' },
  { label: 'Media', href: '#media' },
  { label: 'Contact', href: '#contact' },
];

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Content entrance
      const columns = contentRef.current?.querySelectorAll('.footer-column');
      if (columns) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: footerRef.current,
            start: 'top 90%',
            onEnter: () => {
              gsap.fromTo(
                columns,
                { y: 20, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.1,
                  ease: 'expo.out',
                }
              );
            },
            once: true,
          })
        );
      }

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative bg-deep-forest py-16 md:py-20">
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        <div
          ref={contentRef}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12"
        >
          {/* Column 1: Logo & Tagline */}
          <div className="footer-column opacity-0 lg:col-span-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-heading text-2xl font-bold text-cream block mb-3"
            >
              Ezekiel J. Emanuel
            </a>
            <p className="text-cream/60 text-sm">Science. Policy. Life.</p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://twitter.com/zekeemanuel"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-forest transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ezekiel-emanuel/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-forest transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61584443076128"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-forest transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-column opacity-0">
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-cream/60 hover:text-gold transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="footer-column opacity-0">
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:ezekielemaunelauthor@gmail.com"
                  className="text-cream/60 hover:text-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  ezekielemaunelauthor@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:gideonadeolu11@gmail.com"
                  className="text-cream/60 hover:text-gold transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail size={16} />
                  Bookings & Promotions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Ghostwriter */}
          <div className="footer-column opacity-0">
            <h4 className="font-heading text-lg font-semibold text-cream mb-4">
              Ghostwriter
            </h4>
            <p className="text-cream/60 text-sm mb-3">
              She just started on Fiverr
            </p>
            <a
              href="https://www.fiverr.com/s/7Y9G6xk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold hover:text-cream transition-colors duration-300 text-sm"
            >
              Hire on Fiverr
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream/50 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Ezekiel J. Emanuel. All rights
              reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors duration-300 text-sm"
            >
              Back to Top
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
