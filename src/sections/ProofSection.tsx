import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProofSectionProps {
  className?: string;
}

const ProofSection = ({ className = '' }: ProofSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Parallax for background
      const imgElement = heroRef.current?.querySelector('img');
      if (imgElement) {
        gsap.fromTo(
          imgElement,
          { y: '-4%' },
          {
            y: '4%',
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Statement animation
      gsap.fromTo(
        statementRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Subcopy animation
      gsap.fromTo(
        subcopyRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: subcopyRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Metrics animation
      const metricCards = metricsRef.current?.querySelectorAll('.metric-card');
      if (metricCards) {
        gsap.fromTo(
          metricCards,
          { y: 60, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: metricsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const metrics = [
    { value: '2–3×', label: 'faster releases' },
    { value: '40–60%', label: 'fewer critical bugs' },
    { value: '99.99%', label: 'uptime on supported platforms' },
  ];

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-[#F6F7FA] ${className}`}
    >
      {/* Full-bleed hero with background image */}
      <div
        ref={heroRef}
        className="relative w-full h-screen overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/proof_background_collab.jpg"
            alt="Collaborative workspace"
            className="w-full h-full object-cover scale-110"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-[#0B0D10]/45" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <h2
            ref={statementRef}
            className="text-[clamp(36px,5vw,64px)] font-semibold text-[#F6F7FA] leading-tight max-w-[980px]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Built for teams who ship.
          </h2>
          <p
            ref={subcopyRef}
            className="text-[clamp(15px,1.2vw,20px)] text-[#F6F7FA]/80 leading-relaxed mt-6 max-w-[720px]"
          >
            From early-stage startups to scaling SaaS platforms, we help product teams release faster—with fewer fires.
          </p>
          <div ref={ctaRef} className="flex items-center gap-4 mt-8">
            <Button className="bg-[#2F8E92] hover:bg-[#267a7d] text-white rounded-full px-6 py-2.5 text-sm font-medium button-shadow transition-transform hover:scale-105 flex items-center gap-2">
              Book a call
              <ArrowRight className="w-4 h-4" />
            </Button>
            <a
              href="#"
              className="text-sm font-medium text-[#F6F7FA] hover:text-[#2F8E92] transition-colors flex items-center gap-1"
            >
              View case studies
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Metrics section */}
      <div
        ref={metricsRef}
        className="w-full py-20 px-6 lg:px-10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="metric-card bg-white rounded-[28px] p-8 card-shadow text-center"
            >
              <span
                className="text-[clamp(40px,4vw,56px)] font-bold text-[#2F8E92] block"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {metric.value}
              </span>
              <span className="text-sm text-[#6B7280] mt-2 block">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
