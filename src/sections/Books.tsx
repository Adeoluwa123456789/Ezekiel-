import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Book {
  id: number;
  title: string;
  year: string;
  description: string;
  cover: string;
  link: string;
}

const books: Book[] = [
  {
    id: 1,
    title: 'Eat Your Ice Cream',
    year: '2025',
    description:
      'Six Simple Rules for a Long and Healthy Life — a bold new vision for living well without falling for quick fixes.',
    cover: '/images/eat-your-ice-cream-cover.jpg',
    link: 'https://www.amazon.com/Eat-Your-Ice-Cream-Healthy/dp/0393881812',
  },
  {
    id: 2,
    title: "Which Country Has the World's Best Health Care?",
    year: '2020',
    description:
      'A global tour of healthcare systems and what we can learn from them.',
    cover: '/images/which-country-best-healthcare.png',
    link: 'https://www.amazon.com/Which-Country-Worlds-Health-Care/dp/1541797736',
  },
  {
    id: 3,
    title: 'Prescription for the Future',
    year: '2017',
    description:
      'The twelve transformational practices of highly effective medical organizations.',
    cover: '/images/prescription-for-the-future.jpg',
    link: 'https://www.amazon.com/Prescription-Future-Transformational-Organizations-Implement/dp/161039741X',
  },
  {
    id: 4,
    title: 'Reinventing American Health Care',
    year: '2014',
    description:
      'How the Affordable Care Act will improve our terribly complex, blatantly unjust, outrageously expensive system.',
    cover: '/images/reinventing-american-healthcare.jpg',
    link: 'https://www.amazon.com/Reinventing-American-Health-Outrageously-Expensive/dp/1610393457',
  },
  {
    id: 5,
    title: 'Brothers Emanuel',
    year: '2013',
    description: 'A memoir of an American family.',
    cover: '/images/brothers-emanuel.jpg',
    link: 'https://www.amazon.com/Brothers-Emanuel-Memoir-American-Family/dp/0812982467',
  },
  {
    id: 6,
    title: 'Healthcare, Guaranteed',
    year: '2008',
    description: 'A simple, secure solution for America.',
    cover: '/images/healthcare-guaranteed.jpg',
    link: 'https://www.amazon.com/Healthcare-Guaranteed-Simple-Secure-Solution/dp/1586486405',
  },
];

const Books = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Header entrance
      const header = sectionRef.current?.querySelector('.section-header');
      if (header) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 70%',
            onEnter: () => {
              gsap.fromTo(
                header,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }
              );
            },
            once: true,
          })
        );
      }

      // Book cards stagger entrance
      const cards = cardsRef.current?.querySelectorAll('.book-card');
      if (cards) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: cardsRef.current,
            start: 'top 75%',
            onEnter: () => {
              gsap.fromTo(
                cards,
                { y: 60, opacity: 0, rotateX: 15 },
                {
                  y: 0,
                  opacity: 1,
                  rotateX: 0,
                  duration: 0.7,
                  stagger: 0.12,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="books"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-beige overflow-hidden"
    >
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="section-header text-center mb-16 opacity-0">
          <span className="section-label mb-4 block">Books</span>
          <h2 className="font-heading font-bold text-forest max-w-2xl mx-auto">
            Ideas That Shape How We Think About Health
          </h2>
        </div>

        {/* Books Grid - Staggered shelf style */}
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {books.map((book, index) => (
            <div
              key={book.id}
              className={`book-card group opacity-0 ${
                index % 3 === 1
                  ? 'lg:mt-10'
                  : index % 3 === 2
                  ? 'lg:mt-5'
                  : ''
              }`}
            >
              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {/* Book Cover */}
                <div
                  className="relative mb-5 transition-all duration-300 group-hover:-translate-y-2"
                  style={{ perspective: '800px' }}
                >
                  <div
                    className="relative rounded-lg overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-2xl"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-300" />
                  </div>

                  {/* Shadow beneath */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-black/10 blur-lg rounded-full transition-all duration-300 group-hover:w-[90%] group-hover:bg-black/15" />
                </div>

                {/* Book Info */}
                <div className="text-center">
                  <span className="text-xs text-gold font-medium tracking-wider uppercase mb-2 block">
                    {book.year}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-forest mb-2 group-hover:text-gold transition-colors duration-300">
                    {book.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {book.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-forest group-hover:text-gold transition-colors duration-300">
                    Learn More
                    <ExternalLink size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Books;
