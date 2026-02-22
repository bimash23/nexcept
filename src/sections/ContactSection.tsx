import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Send, Mail, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Left text animation
      gsap.fromTo(
        leftRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form animation
      gsap.fromTo(
        formRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative w-full bg-[#0B0D10] py-20 px-6 lg:px-10 ${className}`}
    >
      {/* Stronger grain overlay for dark section */}
      <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left column - Text */}
          <div ref={leftRef}>
            <h2
              className="text-[clamp(32px,3.6vw,52px)] font-semibold text-[#F6F7FA] leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Let's build something precise.
            </h2>
            <p className="text-[clamp(14px,1.1vw,18px)] text-[#F6F7FA]/70 leading-relaxed mt-6">
              Tell us what you're shipping next. We'll reply within 24 hours.
            </p>

            {/* Contact info */}
            <div className="mt-12 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F8E92]/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#2F8E92]" />
                </div>
                <div>
                  <p className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider">Email</p>
                  <p className="text-sm text-[#F6F7FA]">hello@nexcept.studio</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F8E92]/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#2F8E92]" />
                </div>
                <div>
                  <p className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider">Phone</p>
                  <p className="text-sm text-[#F6F7FA]">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2F8E92]/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#2F8E92]" />
                </div>
                <div>
                  <p className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider">Location</p>
                  <p className="text-sm text-[#F6F7FA]">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Form */}
          <div
            ref={formRef}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[28px] p-8"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#2F8E92]/20 flex items-center justify-center mb-6">
                  <Send className="w-8 h-8 text-[#2F8E92]" />
                </div>
                <h3
                  className="text-2xl font-semibold text-[#F6F7FA]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Message sent!
                </h3>
                <p className="text-sm text-[#F6F7FA]/60 mt-2">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider mb-2 block">
                      Name
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="bg-white/5 border-white/10 text-[#F6F7FA] placeholder:text-[#F6F7FA]/30 focus:border-[#2F8E92] rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider mb-2 block">
                      Email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                      className="bg-white/5 border-white/10 text-[#F6F7FA] placeholder:text-[#F6F7FA]/30 focus:border-[#2F8E92] rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider mb-2 block">
                    Company
                  </label>
                  <Input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="bg-white/5 border-white/10 text-[#F6F7FA] placeholder:text-[#F6F7FA]/30 focus:border-[#2F8E92] rounded-xl"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#F6F7FA]/50 uppercase tracking-wider mb-2 block">
                    Project Summary
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    required
                    rows={4}
                    className="bg-white/5 border-white/10 text-[#F6F7FA] placeholder:text-[#F6F7FA]/30 focus:border-[#2F8E92] rounded-xl resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#2F8E92] hover:bg-[#267a7d] text-white rounded-full py-3 text-sm font-medium button-shadow transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Send message
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#F6F7FA]/50">
            © {new Date().getFullYear()} Nexcept Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#F6F7FA]/50 hover:text-[#F6F7FA] transition-colors">
              Privacy
            </a>
            <a href="#" className="text-sm text-[#F6F7FA]/50 hover:text-[#F6F7FA] transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
