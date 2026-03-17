import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Image reveal with mask
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 70%',
          onEnter: () => {
            gsap.fromTo(
              imageRef.current,
              { clipPath: 'inset(100% 0 0 0)' },
              {
                clipPath: 'inset(0% 0 0 0)',
                duration: 1,
                ease: 'expo.out',
              }
            );
          },
          once: true,
        })
      );

      // Content stagger reveal
      const contentElements = contentRef.current?.querySelectorAll('.reveal');
      if (contentElements) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 60%',
            onEnter: () => {
              gsap.fromTo(
                contentElements,
                { y: 30, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.12,
                  ease: 'expo.out',
                }
              );
            },
            once: true,
          })
        );
      }

      // Stats counter animation
      const statNumbers = statsRef.current?.querySelectorAll('.stat-number');
      if (statNumbers) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: statsRef.current,
            start: 'top 80%',
            onEnter: () => {
              statNumbers.forEach((stat) => {
                const target = parseInt(stat.getAttribute('data-target') || '0');
                gsap.fromTo(
                  stat,
                  { innerText: 0 },
                  {
                    innerText: target,
                    duration: 1.5,
                    ease: 'expo.out',
                    snap: { innerText: 1 },
                    onUpdate: function () {
                      stat.textContent =
                        Math.floor(Number(this.targets()[0].innerText)) + '+';
                    },
                  }
                );
              });
            },
            once: true,
          })
        );
      }

      // Parallax on scroll
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (imageRef.current) {
              gsap.set(imageRef.current, {
                y: 40 - self.progress * 80,
              });
            }
          },
        })
      );

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-cream overflow-hidden"
    >
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div
              ref={imageRef}
              className="relative"
              style={{ clipPath: 'inset(100% 0 0 0)' }}
            >
              {/* Gold frame */}
              <div className="absolute -inset-3 border-[3px] border-gold rounded-lg" />
              <div className="absolute -inset-6 border border-gold/30 rounded-lg" />

              {/* Image */}
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/ezekiel-portrait-2.jpg"
                  alt="Dr. Ezekiel J. Emanuel"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 border border-gold/20 rounded-lg -z-10" />
          </div>

          {/* Right: Content */}
          <div ref={contentRef}>
            <span className="reveal section-label mb-4 block opacity-0">
              About Ezekiel
            </span>

            <h2 className="reveal font-heading font-bold text-forest mb-6 opacity-0">
              A Doctor, Thinker, and Storyteller
            </h2>

            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p className="reveal opacity-0">
                Ezekiel J. Emanuel is a vice provost at the University of
                Pennsylvania, a breast oncologist, and one of the world's leading
                experts on health policy and bioethics. He has served as a Special
                Advisor on Health Policy in the Obama White House and was
                instrumental in drafting the Affordable Care Act.
              </p>

              <p className="reveal opacity-0">
                Dr. Emanuel is the most widely cited bioethicist in history. He has
                authored or edited 15 books and over 350 scientific articles. His
                work regularly appears in the New York Times, The Atlantic,
                Washington Post, and Wall Street Journal. He frequently appears on
                CNN, MSNBC, BBC, and NPR.
              </p>

              <p className="reveal opacity-0">
                A Guggenheim Fellow and Dan David Prize Laureate, Dr. Emanuel brings
                uncommon clarity to complex questions about health, life, and what
                it means to live well.
              </p>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-warm-tan"
            >
              <div className="reveal text-center opacity-0">
                <div
                  className="stat-number font-heading text-4xl md:text-5xl font-bold text-forest mb-1"
                  data-target="15"
                >
                  0+
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Books Authored
                </div>
              </div>
              <div className="reveal text-center opacity-0">
                <div
                  className="stat-number font-heading text-4xl md:text-5xl font-bold text-forest mb-1"
                  data-target="350"
                >
                  0+
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Publications
                </div>
              </div>
              <div className="reveal text-center opacity-0">
                <div
                  className="stat-number font-heading text-4xl md:text-5xl font-bold text-forest mb-1"
                  data-target="40"
                >
                  0+
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Years in Medicine
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
