import { useId, useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Plus } from '@phosphor-icons/react';
import { useTranslation, useLocale } from '../i18n';
import { GradientText, PrimaryLink, SectionTitle } from './solutions/SolutionKit';
import { C, pad, reveal } from './solutions/solutionKitUtils';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

/** Two-column FAQ: pinned heading and contact prompt beside a numbered accordion. */
export default function FAQSection({ title, subtitle, items }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useTranslation();
  const { localePath } = useLocale();
  const baseId = useId();

  return (
    <section id="faq" className="relative py-12 md:py-20 scroll-mt-20">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div {...reveal()} className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="block font-sans font-bold leading-none mb-5" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>
                <GradientText>{pad(items.length)}</GradientText>
              </span>
              <SectionTitle lead={title ?? t.faqSection.title} />
              {subtitle && <p className="mt-4 font-body text-white/65 text-base sm:text-lg leading-relaxed max-w-md">{subtitle}</p>}
              <div className="mt-8">
                <PrimaryLink to={localePath('/contact')}>{t.common.contactUs}</PrimaryLink>
              </div>
            </div>
          </motion.div>

          <ol className="lg:col-span-7 flex flex-col">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `${baseId}-q${index}`;
              const panelId = `${baseId}-a${index}`;
              return (
                <motion.li key={item.question} {...reveal(0.04 * index, 14)} className="border-t border-white/10 last:border-b">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group w-full grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6 py-6 min-h-0 text-start"
                    >
                      <span className="font-sans font-bold text-sm tabular-nums transition-colors duration-300" style={{ color: isOpen ? C.cta : 'rgba(255,255,255,0.35)' }}>
                        {pad(index + 1)}
                      </span>
                      <span className={`font-sans font-semibold text-base lg:text-lg leading-snug transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                        {item.question}
                      </span>
                      <span
                        aria-hidden
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                          background: isOpen ? C.cta : 'rgba(255,255,255,0.06)',
                          color: isOpen ? C.bg : 'rgba(255,255,255,0.7)',
                          border: `1px solid ${isOpen ? C.cta : 'rgba(255,255,255,0.15)'}`,
                          transform: isOpen ? 'rotate(45deg)' : 'none',
                        }}
                      >
                        <Plus weight="bold" size={16} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="ps-10 sm:ps-12 pe-12 pb-6 font-body text-sm lg:text-base text-white/70 leading-relaxed">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
