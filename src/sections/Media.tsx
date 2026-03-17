import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Play, FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// SVG logos for media outlets
const mediaLogos = [
  {
    name: 'The New York Times',
    svg: (
      <svg viewBox="0 0 200 30" className="h-6 w-auto fill-current">
        <text x="0" y="22" className="font-serif text-[18px] font-bold">
          The New York Times
        </text>
      </svg>
    ),
  },
  {
    name: 'The Washington Post',
    svg: (
      <svg viewBox="0 0 200 30" className="h-6 w-auto fill-current">
        <text x="0" y="22" className="font-serif text-[16px] font-bold">
          The Washington Post
        </text>
      </svg>
    ),
  },
  {
    name: 'The Atlantic',
    svg: (
      <svg viewBox="0 0 120 30" className="h-6 w-auto fill-current">
        <text x="0" y="22" className="font-serif text-[20px] font-bold italic">
          The Atlantic
        </text>
      </svg>
    ),
  },
  {
    name: 'WSJ',
    svg: (
      <svg viewBox="0 0 200 30" className="h-6 w-auto fill-current">
        <text x="0" y="22" className="font-serif text-[14px] font-bold">
          The Wall Street Journal
        </text>
      </svg>
    ),
  },
  {
    name: 'CNN',
    svg: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto fill-current">
        <text x="0" y="24" className="font-sans text-[24px] font-black tracking-tight">
          CNN
        </text>
      </svg>
    ),
  },
  {
    name: 'MSNBC',
    svg: (
      <svg viewBox="0 0 100 30" className="h-6 w-auto fill-current">
        <text x="0" y="22" className="font-sans text-[20px] font-bold tracking-tight">
          MSNBC
        </text>
      </svg>
    ),
  },
  {
    name: 'BBC',
    svg: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto fill-current">
        <text x="0" y="24" className="font-sans text-[24px] font-black">
          BBC
        </text>
      </svg>
    ),
  },
  {
    name: 'NPR',
    svg: (
      <svg viewBox="0 0 80 30" className="h-7 w-auto fill-current">
        <text x="0" y="24" className="font-sans text-[24px] font-bold tracking-wider">
          NPR
        </text>
      </svg>
    ),
  },
];

const featuredArticles = [
  {
    title: 'The Secret to a Long and Healthy Life',
    outlet: 'CBS Sunday Morning',
    date: 'January 2026',
    type: 'video',
    link: 'https://www.cbsnews.com/video/dr-ezekiel-emanuel-eat-ice-cream-and-other-tips-for-a-long-and-healthy-life/',
  },
  {
    title: 'Books to Help You Make Those Resolutions',
    outlet: 'The New York Times',
    date: 'December 2025',
    type: 'article',
    link: 'https://www.nytimes.com/2025/12/27/books/review/books-for-new-years-resolutions.html',
  },
  {
    title: 'Ice Cream and Other Keys to a Long Life',
    outlet: 'Yale Insights Podcast',
    date: 'January 2026',
    type: 'podcast',
    link: 'https://insights.som.yale.edu/podcasts/health-veritas/ezekiel-emanuel-ice-cream-and-other-keys-to-long-life',
  },
];

const Media = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const articlesRef = useRef<HTMLDivElement>(null);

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

      // Logos entrance
      const logos = logosRef.current?.querySelectorAll('.logo-item');
      if (logos) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: logosRef.current,
            start: 'top 80%',
            onEnter: () => {
              gsap.fromTo(
                logos,
                { y: 20, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  stagger: 0.05,
                  ease: 'expo.out',
                }
              );
            },
            once: true,
          })
        );
      }

      // Articles entrance
      const articles = articlesRef.current?.querySelectorAll('.article-card');
      if (articles) {
        scrollTriggers.push(
          ScrollTrigger.create({
            trigger: articlesRef.current,
            start: 'top 80%',
            onEnter: () => {
              gsap.fromTo(
                articles,
                { y: 40, opacity: 0 },
                {
                  y: 0,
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

      return () => {
        scrollTriggers.forEach((st) => st.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play size={16} className="text-gold" />;
      case 'podcast':
        return <Play size={16} className="text-gold" />;
      default:
        return <FileText size={16} className="text-gold" />;
    }
  };

  return (
    <section
      id="media"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-cream overflow-hidden"
    >
      <div className="relative z-10 w-[90%] max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="section-header text-center mb-12 opacity-0">
          <span className="section-label mb-4 block">Media</span>
          <h2 className="font-heading font-bold text-forest">Featured In</h2>
        </div>

        {/* Logo Grid */}
        <div
          ref={logosRef}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-12 mb-16"
        >
          {mediaLogos.map((logo, index) => (
            <div
              key={index}
              className="logo-item flex items-center justify-center text-gray-400 hover:text-forest transition-colors duration-300 opacity-0"
            >
              {logo.svg}
            </div>
          ))}
        </div>

        {/* Featured Articles */}
        <div className="mb-8">
          <h3 className="font-heading text-xl font-semibold text-forest mb-6 text-center">
            Recent Features
          </h3>
        </div>

        <div
          ref={articlesRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredArticles.map((article, index) => (
            <a
              key={index}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="article-card group bg-beige rounded-lg p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg opacity-0"
            >
              <div className="flex items-center gap-2 mb-4">
                {getIcon(article.type)}
                <span className="text-xs text-gray-500 uppercase tracking-wider">
                  {article.type}
                </span>
              </div>

              <h4 className="font-heading text-lg font-semibold text-forest mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                {article.title}
              </h4>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{article.outlet}</span>
                <span>{article.date}</span>
              </div>

              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-forest group-hover:text-gold transition-colors duration-300">
                <span>Read More</span>
                <ExternalLink
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;
