import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightTopCardRef = useRef<HTMLDivElement>(null);
  const rightBottomCardRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);

  // Entrance animation (auto-play on load)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Left photo card
      tl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, duration: 1 },
        0
      );

      // Right top photo card
      tl.fromTo(
        rightTopCardRef.current,
        { x: '60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, duration: 1 },
        0.08
      );

      // Right bottom text card
      tl.fromTo(
        rightBottomCardRef.current,
        { x: '60vw', opacity: 0, y: '6vh' },
        { x: 0, opacity: 1, y: 0, duration: 1 },
        0.16
      );

      // Circle CTA
      tl.fromTo(
        circleRef.current,
        { scale: 0, rotation: -20 },
        { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(1.8)' },
        0.55
      );

      // Headline + subcopy
      tl.fromTo(
        [headlineRef.current, subcopyRef.current],
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, ease: 'power2.out' },
        0.45
      );

      // CTA row
      tl.fromTo(
        ctaRowRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
        0.6
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([leftCardRef.current, rightTopCardRef.current, rightBottomCardRef.current], {
              x: 0,
              y: 0,
              opacity: 1,
            });
            gsap.set(circleRef.current, { scale: 1, opacity: 1 });
          },
        },
      });

      // Exit phase (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '-40vw', y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightTopCardRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '40vw', y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightBottomCardRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '40vw', y: '12vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        circleRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.6, opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full h-screen bg-[#F6F7FA] overflow-hidden ${className}`}
    >
      {/* Left photo card */}
      <div
        ref={leftCardRef}
        className="absolute left-[6vw] top-[18vh] w-[46vw] h-[64vh] rounded-[28px] overflow-hidden card-shadow will-change-transform"
      >
        <img
          src="/hero_left_office.jpg"
          alt="Modern office workspace"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right top photo card */}
      <div
        ref={rightTopCardRef}
        className="absolute left-[54vw] top-[18vh] w-[40vw] h-[28vh] rounded-[28px] overflow-hidden card-shadow will-change-transform"
      >
        <img
          src="/hero_right_top_meeting.jpg"
          alt="Team meeting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right bottom text card */}
      <div
        ref={rightBottomCardRef}
        className="absolute left-[54vw] top-[50vh] w-[40vw] h-[32vh] rounded-[28px] bg-white/92 backdrop-blur-sm card-shadow will-change-transform flex flex-col justify-between p-8"
      >
        {/* Micro label */}
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
          Product Engineering Partner
        </span>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-[clamp(24px,2.8vw,42px)] font-semibold text-[#0B0D10] leading-tight mt-2"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Software that moves as fast as your roadmap.
        </h1>

        {/* Subcopy */}
        <p
          ref={subcopyRef}
          className="text-[clamp(13px,1vw,16px)] text-[#6B7280] leading-relaxed mt-3"
        >
          Strategy, design, and engineering for product teams shipping new features weekly.
        </p>

        {/* CTA row */}
        <div ref={ctaRowRef} className="flex items-center gap-4 mt-4">
          <Button className="bg-[#2F8E92] hover:bg-[#267a7d] text-white rounded-full px-6 py-2.5 text-sm font-medium button-shadow transition-transform hover:scale-105 flex items-center gap-2">
            Book a call
            <ArrowRight className="w-4 h-4" />
          </Button>
          <a
            href="#work"
            className="text-sm font-medium text-[#0B0D10] hover:text-[#2F8E92] transition-colors flex items-center gap-1"
          >
            See recent work
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Teal circle CTA */}
      <div
        ref={circleRef}
        className="absolute left-[48vw] top-[46vh] w-[110px] h-[110px] rounded-full bg-[#2F8E92] flex items-center justify-center cursor-pointer transition-transform hover:scale-110 will-change-transform z-10"
      >
        <ArrowUpRight className="w-8 h-8 text-white" />
      </div>
    </section>
  );
};

export default HeroSection;
