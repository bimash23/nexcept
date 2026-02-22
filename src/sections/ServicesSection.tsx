import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Lightbulb, 
  Palette, 
  Code2, 
  Rocket, 
  Cpu,
  Quote
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  className?: string;
}

const ServicesSection = ({ className = '' }: ServicesSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      const cards = cardsRef.current?.querySelectorAll('.bento-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 70, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Icon chips animation
      const iconChips = cardsRef.current?.querySelectorAll('.icon-chip');
      if (iconChips) {
        gsap.fromTo(
          iconChips,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: Lightbulb,
      title: 'Product Strategy',
      description: 'Define roadmap priorities, user journeys, and feature sets that align with business goals.',
      span: 'col-span-1',
    },
    {
      icon: Palette,
      title: 'Design Systems',
      description: 'Build scalable UI libraries that ensure consistency across your product ecosystem.',
      span: 'col-span-1',
    },
    {
      icon: Code2,
      title: 'Web & Mobile Engineering',
      description: 'Full-stack development with modern frameworks and clean, maintainable code.',
      span: 'col-span-1',
    },
    {
      icon: Rocket,
      title: 'QA & Launch Support',
      description: 'Comprehensive testing, CI/CD pipelines, and deployment strategies for smooth releases.',
      span: 'col-span-1',
    },
    {
      icon: Cpu,
      title: 'Platform Modernization',
      description: 'Legacy system upgrades, performance optimization, and technical debt reduction.',
      span: 'col-span-1',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`relative w-full bg-[#F6F7FA] py-20 px-6 lg:px-10 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12">
          <h2
            className="text-[clamp(32px,3.6vw,52px)] font-semibold text-[#0B0D10] leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            What we do best.
          </h2>
          <p className="text-[clamp(14px,1.1vw,18px)] text-[#6B7280] leading-relaxed mt-4 max-w-[600px]">
            A small team, senior hands-on work, and a process designed to reduce risk at every step.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className={`bento-card bg-white rounded-[28px] p-8 card-shadow hover:shadow-xl transition-shadow duration-300 ${service.span}`}
            >
              <div className="icon-chip w-12 h-12 rounded-full bg-[#2F8E92]/10 flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6 text-[#2F8E92]" />
              </div>
              <h3
                className="text-xl font-semibold text-[#0B0D10] mb-3"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                {service.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}

          {/* Testimonial card */}
          <div className="bento-card bg-[#0B0D10] rounded-[28px] p-8 card-shadow md:col-span-2 lg:col-span-1">
            <Quote className="w-8 h-8 text-[#2F8E92] mb-6" />
            <p
              className="text-lg text-[#F6F7FA] leading-relaxed italic"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              "Nexcept turned our roadmap chaos into a calm, weekly shipping rhythm."
            </p>
            <div className="mt-6 pt-6 border-t border-[#F6F7FA]/10">
              <p className="text-sm text-[#F6F7FA]/80 font-medium">
                Engineering Lead
              </p>
              <p className="text-xs text-[#F6F7FA]/50 mt-1">
                B2B SaaS Company
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
