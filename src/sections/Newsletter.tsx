import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Loader2, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Newsletter = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Background wipe animation
      scrollTriggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(
              sectionRef.current,
              { clipPath: 'circle(0% at 50% 50%)' },
              {
                clipPath: 'circle(150% at 50% 50%)',
                duration: 0.8,
                ease: 'expo.out',
              }
            );
          },
          once: true,
        })
      );

      // Content entrance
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
                  stagger: 0.1,
                  ease: 'expo.out',
                  delay: 0.3,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName) return;

    setIsSubmitting(true);

    // Send email to ezekielemaunelauthor@gmail.com
    const subject = encodeURIComponent(`Newsletter Subscription from ${firstName}`);
    const body = encodeURIComponent(`Hello,\n\nI would like to subscribe to the newsletter.\n\nName: ${firstName}\nEmail: ${email}\n\nBest regards,\n${firstName}`);
    window.location.href = `mailto:ezekielemaunelauthor@gmail.com?subject=${subject}&body=${body}`;

    // Simulate delay for UX
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-forest overflow-hidden"
      style={{ clipPath: 'circle(0% at 50% 50%)' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 20%, rgba(198, 162, 58, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
        />
      </div>

      <div className="relative z-10 w-[90%] max-w-[600px] mx-auto">
        <div ref={contentRef} className="text-center">
          <h2 className="reveal font-heading font-bold text-cream mb-4 opacity-0">
            Stay Connected
          </h2>

          <p className="reveal text-cream/80 mb-10 opacity-0">
            Get Ezekiel's latest thinking on health, life, and what it means to
            live well.
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="reveal grid sm:grid-cols-2 gap-4 opacity-0">
                <div>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-cream/10 border border-cream/20 rounded-lg text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300"
                    required
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 bg-cream/10 border border-cream/20 rounded-lg text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="reveal opacity-0">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gold text-forest font-semibold text-sm uppercase tracking-wide rounded-lg transition-all duration-300 hover:bg-cream hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send size={16} />
                    </>
                  )}
                </button>
              </div>

              <p className="reveal text-cream/50 text-sm opacity-0">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </form>
          ) : (
            <div className="reveal bg-cream/10 rounded-lg p-8 opacity-0">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={32} className="text-forest" />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-cream mb-2">
                Almost There!
              </h3>
              <p className="text-cream/80 mb-4">
                Your email client should open shortly. Simply send the email to complete your subscription.
              </p>
              <a
                href="mailto:ezekielemaunelauthor@gmail.com"
                className="inline-flex items-center gap-2 text-gold hover:text-cream transition-colors duration-300"
              >
                <Mail size={16} />
                ezekielemaunelauthor@gmail.com
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
