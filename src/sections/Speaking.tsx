import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mic, Calendar, ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const topics = [
  'The Future of Health Care',
  'Living Well and Aging Wisely',
  'Bioethics in the Modern Age',
  'Policy That Saves Lives',
];

const venues = [
  'World Economic Forum',
  'Chicago Humanities Festival',
  'Harvard Club of New York',
  'Commonwealth Club',
];

const Speaking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Content entrance
      const contentElements = contentRef.current?.querySelectorAll('.reveal');
      if (contentElements) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 70%',
            onEnter: () => {
              gsap.fromTo(
                contentElements,
                { x: -30, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.6,
                  stagger: 0.1,
                  ease: 'expo.out',
                }
              );
            },
            once: true,
          })
        );
      }

      // Image reveal
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 60%',
          onEnter: () => {
            gsap.fromTo(
              imageRef.current,
              { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' },
              {
                clipPath: 'polygon(0% 0, 100% 0, 100% 100%, 0% 100%)',
                duration: 1,
                ease: 'expo.out',
                delay: 0.2,
              }
            );
          },
          once: true,
        })
      );

      // Parallax
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (imageRef.current) {
              gsap.set(imageRef.current.querySelector('img'), {
                y: 30 - self.progress * 60,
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
      id="speaking"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-cream overflow-hidden"
    >
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center">
          {/* Left: Content */}
          <div ref={contentRef} className="lg:pr-16">
            <span className="reveal section-label mb-4 block opacity-0">
              Speaking
            </span>

            <h2 className="reveal font-heading font-bold text-forest mb-6 opacity-0">
              Book Ezekiel to Speak
            </h2>

            <p className="reveal text-gray-600 leading-relaxed mb-8 opacity-0">
              Dr. Emanuel is a sought-after keynote speaker on health policy,
              longevity, bioethics, and the future of medicine. He brings complex
              ideas to life with wit, clarity, and a physician's practical wisdom.
            </p>

            {/* Topics */}
            <div className="reveal mb-8 opacity-0">
              <h3 className="font-heading text-lg font-semibold text-forest mb-4 flex items-center gap-2">
                <Mic size={20} className="text-gold" />
                Speaking Topics
              </h3>
              <ul className="space-y-3">
                {topics.map((topic, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-600 group"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold transition-transform duration-300 group-hover:scale-125" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Past Venues */}
            <div className="reveal mb-8 opacity-0">
              <h3 className="font-heading text-lg font-semibold text-forest mb-4 flex items-center gap-2">
                <Calendar size={20} className="text-gold" />
                Past Venues
              </h3>
              <div className="flex flex-wrap gap-2">
                {venues.map((venue, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-beige text-sm text-gray-600 rounded-full"
                  >
                    {venue}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="reveal opacity-0">
              <a
                href="mailto:gideonadeolu11@gmail.com"
                className="btn-primary inline-flex items-center gap-2 group"
              >
                Inquire About Speaking
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div
            ref={imageRef}
            className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden"
            style={{
              clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
            }}
          >
            <img
              src="/images/ezekiel-portrait.jpg"
              alt="Dr. Ezekiel J. Emanuel speaking"
              className="w-full h-full object-cover"
            />
            {/* Green overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-l from-forest/60 via-forest/30 to-transparent" />

            {/* Quote overlay */}
            <div className="absolute bottom-8 left-8 right-8">
              <blockquote className="text-white/90 font-heading text-xl italic mb-3">
                "A captivating speaker who makes complex health policy accessible
                to everyone."
              </blockquote>
              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Check size={16} className="text-gold" />
                <span>World Economic Forum attendee</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagonal decoration */}
      <div
        className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold/20 to-transparent hidden lg:block"
        style={{ transform: 'rotate(5deg)' }}
      />
    </section>
  );
};

export default Speaking;
