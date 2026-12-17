import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_CHANNELS, type ContactChannel } from '../data/portfolioData';
import { useMagnetic, usePrefersReducedMotion } from '../hooks/useMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Interactive3DCard } from './Interactive3DCard';
import { KineticHeading } from './KineticHeading';
import { ScrollPlusAccent } from './ScrollPlusAccent';

interface ContactSectionProps {
  prefilledSubject: string | null;
  onClearPrefill: () => void;
}

function ChannelIcon({ icon }: { icon: ContactChannel['icon'] }) {
  const iconClass =
    'w-5 h-5 text-primary transition-transform duration-300 ease-editorial group-hover:scale-110';
  switch (icon) {
    case 'mail':
      return <Mail className={iconClass} />;
    case 'work':
      return <Briefcase className={iconClass} />;
    case 'code':
      return <Code2 className={iconClass} />;
    case 'chat':
      return <MessageCircle className={iconClass} />;
  }
}

const CONTACT_INTRO =
  'Open for collaboration, digital product discussions, system design, or just a good chat about technology.';

export function ContactSection({ prefilledSubject, onClearPrefill }: ContactSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0);
  const magneticSubmitRef = useMagnetic<HTMLButtonElement>(80, 0.24);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage(
        `Hi Haykal, I'm interested in discussing a ${prefilledSubject} project.`
      );
      setSubmittedInfo(null);
      onClearPrefill();
    }
  }, [prefilledSubject, onClearPrefill]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmittedInfo({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  const mailtoHref = submittedInfo
    ? `mailto:haykalfajarsatriani@gmail.com?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${submittedInfo.name}`
      )}&body=${encodeURIComponent(
        `${submittedInfo.message}\n\nFrom: ${submittedInfo.name} (${submittedInfo.email})`
      )}`
    : '';

  const revealClass = reducedMotion
    ? ''
    : isVisible
      ? 'scroll-stagger-item'
      : 'opacity-0 translate-y-[16px]';

  return (
    <section
      ref={ref}
      id="contact"
      className="py-20 lg:py-28 bg-surface/25 border-t border-white/50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div
              className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-primary mb-2 ${revealClass}`}
              style={!reducedMotion && isVisible ? { animationDelay: '0ms' } : undefined}
            >
              <ScrollPlusAccent containerRef={ref} />
              <span>/ 05 CONTACT</span>
            </div>
            <div className="mb-4">
              <KineticHeading
                text="Let's Build Something Meaningful Together."
                isVisible={isVisible}
                className="text-[30px] md:text-[38px] leading-[1.18] font-bold tracking-[-0.02em] text-on-surface [text-wrap:balance]"
                baseDelayMs={80}
                staggerMs={55}
              />
            </div>
            <p
              className={`text-[15px] leading-[26px] text-on-surface-variant mb-8 ${revealClass}`}
              style={!reducedMotion && isVisible ? { animationDelay: '160ms' } : undefined}
            >
              {CONTACT_INTRO}
            </p>

            <div className="flex flex-col gap-3">
              {CONTACT_CHANNELS.map((channel, idx) => (
                <div
                  key={channel.id}
                  className={revealClass}
                  style={!reducedMotion && isVisible ? { animationDelay: `${220 + idx * 75}ms` } : undefined}
                >
                  <Interactive3DCard maxTiltDeg={4.5} liftPx={3} className="rounded-2xl">
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group relative z-[1] flex items-center justify-between p-4 rounded-2xl glass-card focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <div className="flex items-center gap-3.5">
                        <ChannelIcon icon={channel.icon} />
                        <span className="text-[14px] font-semibold text-on-surface">
                          {channel.label}
                        </span>
                      </div>
                      <ArrowRight className="w-[18px] h-[18px] text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 ease-editorial" />
                    </a>
                  </Interactive3DCard>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-7 ${revealClass}`}
            style={!reducedMotion && isVisible ? { animationDelay: '200ms' } : undefined}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-7 md:p-9 flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group">
                  <label
                    htmlFor="contact-name"
                    className="block text-[12px] font-semibold text-on-surface mb-2 transition-colors duration-200 group-focus-within:text-primary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white/80 border border-white/90 text-on-surface text-[14px] px-4 py-3 focus:bg-white focus:border-primary focus:ring-2 focus:ring-secondary-fixed focus:-translate-y-0.5 outline-none transition-all duration-200 ease-editorial shadow-xs"
                  />
                </div>
                <div className="group">
                  <label
                    htmlFor="contact-email"
                    className="block text-[12px] font-semibold text-on-surface mb-2 transition-colors duration-200 group-focus-within:text-primary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white/80 border border-white/90 text-on-surface text-[14px] px-4 py-3 focus:bg-white focus:border-primary focus:ring-2 focus:ring-secondary-fixed focus:-translate-y-0.5 outline-none transition-all duration-200 ease-editorial shadow-xs"
                  />
                </div>
              </div>

              <div className="group">
                <label
                  htmlFor="contact-message"
                  className="block text-[12px] font-semibold text-on-surface mb-2 transition-colors duration-200 group-focus-within:text-primary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or idea..."
                  className="w-full rounded-xl bg-white/80 border border-white/90 text-on-surface text-[14px] px-4 py-3 focus:bg-white focus:border-primary focus:ring-2 focus:ring-secondary-fixed focus:-translate-y-0.5 outline-none transition-all duration-200 ease-editorial shadow-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  ref={magneticSubmitRef}
                  type="submit"
                  className="group/btn btn-soft-glass inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-container hover:scale-[1.03] self-start whitespace-nowrap shadow-sm shadow-primary/25 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Send Message
                  <Send className="w-[18px] h-[18px] transition-transform duration-200 ease-editorial group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>

              <AnimatePresence>
                {submittedInfo && (
                  <motion.div
                    key="contact-status"
                    role="status"
                    initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="p-4 rounded-xl glass-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-[13px] font-medium text-on-surface">
                        Thank you, {submittedInfo.name}! Your message has been prepared.
                      </p>
                    </div>
                    <a
                      href={mailtoHref}
                      className="group/btn inline-flex items-center gap-1.5 text-[12px] font-bold text-primary hover:text-primary-container whitespace-nowrap shrink-0"
                    >
                      Open in Email App
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover/btn:translate-x-0.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
