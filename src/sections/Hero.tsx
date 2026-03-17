import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // Headline animation - word by word
      const headlineWords = headlineRef.current?.querySelectorAll('.word');
      if (headlineWords) {
        tl.fromTo(
          headlineWords,
          { y: 60, opacity: 0, rotateX: 45 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.08 },
          0.3
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6 },
        0.8
      );

      // CTA buttons
      const ctaButtons = ctaRef.current?.querySelectorAll('button');
      if (ctaButtons) {
        tl.fromTo(
          ctaButtons,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
          1
        );
      }

      // Image reveal
      tl.fromTo(
        imageRef.current,
        { clipPath: 'circle(0% at 50% 50%)', scale: 1.1 },
        { clipPath: 'circle(100% at 50% 50%)', scale: 1, duration: 1.2 },
        0.4
      );

      // Floating blobs
      const blobs = blobsRef.current?.querySelectorAll('.blob');
      if (blobs) {
        tl.fromTo(
          blobs,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.8, stagger: 0.15 },
          0.8
        );
      }

      // Scroll-triggered parallax
      const scrollTriggers: ScrollTrigger[] = [];

      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            if (headlineRef.current) {
              gsap.set(headlineRef.current, {
                y: -50 * progress,
                opacity: 1 - progress,
              });
            }
            if (subheadlineRef.current) {
              gsap.set(subheadlineRef.current, {
                y: -80 * progress,
                opacity: 1 - progress * 1.5,
              });
            }
            if (imageRef.current) {
              gsap.set(imageRef.current, {
                scale: 1 + 0.05 * progress,
                y: -30 * progress,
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

  // Floating blob animation
  useEffect(() => {
    const blobs = blobsRef.current?.querySelectorAll('.blob');
    if (!blobs) return;

    const animations: gsap.core.Tween[] = [];

    blobs.forEach((blob, index) => {
      const anim = gsap.to(blob, {
        y: `${Math.sin(index * 1.5) * 20 + 10}`,
        x: `${Math.cos(index * 2) * 15}`,
        duration: 4 + index * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      animations.push(anim);
    });

    return () => {
      animations.forEach((anim) => anim.kill());
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-cream overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 20% 30%, rgba(198, 162, 58, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(22, 91, 58, 0.1) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Floating blobs */}
      <div ref={blobsRef} className="absolute inset-0 pointer-events-none">
        <div
          className="blob absolute w-[400px] h-[400px] rounded-full opacity-0"
          style={{
            background: 'rgba(198, 162, 58, 0.08)',
            filter: 'blur(60px)',
            top: '10%',
            left: '-5%',
          }}
        />
        <div
          className="blob absolute w-[300px] h-[300px] rounded-full opacity-0"
          style={{
            background: 'rgba(22, 91, 58, 0.06)',
            filter: 'blur(50px)',
            bottom: '20%',
            right: '10%',
          }}
        />
        <div
          className="blob absolute w-[250px] h-[250px] rounded-full opacity-0"
          style={{
            background: 'rgba(198, 162, 58, 0.05)',
            filter: 'blur(40px)',
            top: '50%',
            left: '30%',
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full pt-24 lg:pt-0">
          {/* Left: Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div ref={headlineRef} className="mb-6">
              <h1 className="font-heading font-bold text-forest leading-[1.1]">
                <span className="word inline-block mr-3">Science.</span>
                <span className="word inline-block mr-3">Policy.</span>
                <span className="word inline-block">Life.</span>
                <br />
                <span className="word inline-block mt-2">
                  Written for the rest of us.
                </span>
              </h1>
            </div>

            <p
              ref={subheadlineRef}
              className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 mb-8 opacity-0"
            >
              Dr. Ezekiel J. Emanuel — oncologist, bioethicist, and one of
              America's leading voices on health, longevity, and living well.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => scrollToSection('#featured-book')}
                className="btn-primary"
              >
                Get the Book
              </button>
              <button
                onClick={() => scrollToSection('#speaking')}
                className="btn-secondary"
              >
                Book Ezekiel to Speak
              </button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              ref={imageRef}
              className="relative w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px]"
              style={{ clipPath: 'circle(0% at 50% 50%)' }}
            >
              {/* Gold border frame */}
              <div className="absolute -inset-4 border-[3px] border-gold/40 rounded-lg" />
              <div className="absolute -inset-8 border border-gold/20 rounded-lg" />

              {/* Image */}
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/images/ezekiel-portrait.jpg"
                  alt="Dr. Ezekiel J. Emanuel"
                  className="w-full h-auto object-cover"
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest/10 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={() => scrollToSection('#featured-book')}
          className="flex flex-col items-center text-forest/60 hover:text-forest transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <ChevronDown className="animate-bounce" size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
