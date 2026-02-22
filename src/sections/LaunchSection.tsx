import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LaunchSectionProps {
  className?: string;
}

const LaunchSection = ({ className = '' }: LaunchSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightTopCardRef = useRef<HTMLDivElement>(null);
  const rightBottomCardRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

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
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        rightTopCardRef.current,
        { x: '55vw', y: '-10vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        rightBottomCardRef.current,
        { x: '55vw', y: '12vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        circleRef.current,
        { scale: 0, rotation: -25 },
        { scale: 1, rotation: 0, ease: 'back.out(1.5)' },
        0.15
      );

      scrollTl.fromTo(
        captionRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-35vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightTopCardRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '35vw', y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightBottomCardRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '35vw', y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        circleRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.65, opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        captionRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className={`relative w-full h-screen bg-[#F6F7FA] overflow-hidden ${className}`}
    >
      {/* Left large photo card */}
      <div
        ref={leftCardRef}
        className="absolute left-[6vw] top-[14vh] w-[46vw] h-[72vh] rounded-[28px] overflow-hidden card-shadow will-change-transform"
      >
        <img
          src="/launch_left_support.jpg"
          alt="Support team"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right top photo card */}
      <div
        ref={rightTopCardRef}
        className="absolute left-[54vw] top-[14vh] w-[40vw] h-[28vh] rounded-[28px] overflow-hidden card-shadow will-change-transform"
      >
        <img
          src="/launch_right_top_call.jpg"
          alt="Video call"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right bottom text card */}
      <div
        ref={rightBottomCardRef}
        className="absolute left-[54vw] top-[46vh] w-[40vw] h-[40vh] rounded-[28px] bg-white/92 backdrop-blur-sm card-shadow will-change-transform flex flex-col justify-between p-8"
      >
        <div>
          <h2
            className="text-[clamp(26px,3vw,44px)] font-semibold text-[#0B0D10] leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Ship with confidence.
          </h2>
          <p className="text-[clamp(13px,1vw,16px)] text-[#6B7280] leading-relaxed mt-4">
            Testing, performance budgets, and release workflows that keep launches calm—and rollback ready.
          </p>
        </div>
        <a
          href="#"
          className="text-sm font-medium text-[#0B0D10] hover:text-[#2F8E92] transition-colors flex items-center gap-1 mt-4"
        >
          Explore our launch process
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Teal circle CTA */}
      <div
        ref={circleRef}
        className="absolute left-[48vw] top-[42vh] w-[110px] h-[110px] rounded-full bg-[#2F8E92] flex items-center justify-center cursor-pointer transition-transform hover:scale-110 will-change-transform z-10"
      >
        <ArrowUpRight className="w-8 h-8 text-white" />
      </div>

      {/* Caption */}
      <p
        ref={captionRef}
        className="absolute left-[6vw] top-[88vh] text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]"
      >
        CI/CD • Automated testing • Monitoring
      </p>
    </section>
  );
};

export default LaunchSection;
