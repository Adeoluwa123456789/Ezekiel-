import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FeaturedBook = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Book 3D rotation on scroll
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
          onUpdate: (self) => {
            const rotation = -15 + self.progress * 30; // -15 to 15 degrees
            if (bookRef.current) {
              gsap.set(bookRef.current, {
                rotateY: rotation,
              });
            }
          },
        })
      );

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
                { y: 40, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  stagger: 0.1,
                  ease: 'expo.out',
                }
              );
            },
            once: true,
          })
        );
      }

      // Book entrance
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 70%',
          onEnter: () => {
            gsap.fromTo(
              bookRef.current,
              { rotateY: -90, opacity: 0 },
              { rotateY: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.3 }
            );
          },
          once: true,
        })
      );

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Floating animation for book
  useEffect(() => {
    if (!bookRef.current) return;

    const floatAnim = gsap.to(bookRef.current, {
      y: -8,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    return () => {
      floatAnim.kill();
    };
  }, []);

  return (
    <section
      id="featured-book"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-beige overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-30">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 100% 50%, rgba(198, 162, 58, 0.1) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <span className="reveal section-label mb-4 block opacity-0">
              Latest Book
            </span>

            <h2 className="reveal font-heading font-bold text-forest mb-4 opacity-0">
              Eat Your Ice Cream
            </h2>

            <p className="reveal text-lg text-gold font-medium mb-6 opacity-0">
              Six Simple Rules for a Long and Healthy Life
            </p>

            <p className="reveal text-gray-600 mb-8 leading-relaxed opacity-0">
              In this bold new vision for living well, Dr. Emanuel explores how to
              embrace health, happiness, and longevity without falling for quick
              fixes or unrealistic promises. Wellness shouldn't be difficult—it
              should be an invisible part of your lifestyle that yields maximum
              health benefits with the least work.
            </p>

            <div className="reveal mb-8 opacity-0">
              <a
                href="https://www.amazon.com/Eat-Your-Ice-Cream-Healthy/dp/0393881812"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center gap-2"
              >
                Buy on Amazon
                <ExternalLink size={16} />
              </a>
            </div>

            {/* Quote */}
            <div className="reveal relative pl-6 border-l-2 border-gold opacity-0">
              <Quote
                className="absolute -left-3 -top-2 text-gold/40"
                size={24}
              />
              <blockquote className="text-gray-700 italic font-heading text-lg">
                "The wellness book we've all been waiting for—refreshingly honest,
                brilliantly pragmatic, and deeply human."
              </blockquote>
              <cite className="block mt-3 text-sm text-gray-500 not-italic">
                — Mark Hyman, MD
              </cite>
            </div>
          </div>

          {/* Right: Book Cover */}
          <div
            className="order-1 lg:order-2 flex justify-center"
            style={{ perspective: '1200px' }}
          >
            <div
              ref={bookRef}
              className="relative w-[250px] sm:w-[300px] md:w-[350px] opacity-0"
              style={{
                transformStyle: 'preserve-3d',
                boxShadow: '-20px 20px 40px rgba(0,0,0,0.2)',
              }}
            >
              {/* Book shadow that moves with rotation */}
              <div
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/20 blur-xl rounded-full"
                style={{ transform: 'translateX(-30%)' }}
              />

              {/* Book cover */}
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="/images/eat-your-ice-cream-cover.jpg"
                  alt="Eat Your Ice Cream book cover"
                  className="w-full h-auto"
                />
              </div>

              {/* Decorative ice cream cones */}
              <div className="absolute -top-6 -right-6 text-gold/30 animate-pulse">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 1.5.5 2.5 1 3.5L12 22l5-10.5c.5-1 1-2 1-3.5 0-3.5-2.5-6-6-6z" />
                </svg>
              </div>
              <div
                className="absolute -bottom-4 -left-4 text-gold/20"
                style={{ animation: 'pulse 3s infinite' }}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 1.5.5 2.5 1 3.5L12 22l5-10.5c.5-1 1-2 1-3.5 0-3.5-2.5-6-6-6z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBook;
