import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '../data/companyData';

interface FaqSectionProps {
  embedded?: boolean;
}

interface FaqAccordionCardProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

function FaqAccordionCard({ item, isOpen, onToggle }: FaqAccordionCardProps) {
  return (
    <div
      className={`overflow-hidden rounded-lg border transition-colors ${
        isOpen
          ? 'border-[#C4DCF2] bg-[#EAF2FA] dark:border-[#1B538D] dark:bg-[#0A3A6E]'
          : 'border-transparent bg-[#F3F6FA] hover:bg-[#EAF1F8] dark:bg-[#07315E] dark:hover:bg-[#0A3A6E]'
      }`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${item.id}-panel`}
        onClick={() => onToggle(item.id)}
        className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-5 px-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00529C] dark:focus-visible:outline-[#4DA8FF]"
      >
        <span className="font-sans text-[15px] font-medium leading-snug text-heading sm:text-[15.5px]">
          {item.question}
        </span>
        <ChevronDown
          className={`h-4.5 w-4.5 shrink-0 text-[#5C728A] transition-transform duration-200 dark:text-blue-200/80 ${
            isOpen ? 'rotate-180 text-[#00529C] dark:text-[#4DA8FF]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={`${item.id}-panel`}
          className="px-6 pb-5 pr-10 text-sm leading-relaxed text-muted sm:text-[15px]"
        >
          {item.answer}
        </div>
      )}
    </div>
  );
}

export function FaqSection({ embedded = false }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // Split evenly into two independent vertical stacks so opening one card never shifts its neighbor column
  const midpoint = Math.ceil(FAQ_ITEMS.length / 2);
  const leftColumn = FAQ_ITEMS.slice(0, midpoint);
  const rightColumn = FAQ_ITEMS.slice(midpoint);

  const innerContent = (
    <div className="mx-auto max-w-5xl">
      <h3 className="text-center font-display text-[clamp(1.55rem,2.8vw,2.15rem)] font-bold tracking-[-0.02em] text-heading">
        Ada pertanyaan? Kami siap{' '}
        <span className="italic text-[#0076C8] dark:text-[#4DA8FF]">membantu!</span>
      </h3>

      <div className="mt-10 grid grid-cols-1 items-start gap-4 md:mt-12 md:grid-cols-2 md:gap-x-7">
        <div className="flex flex-col gap-4">
          {leftColumn.map((item) => (
            <FaqAccordionCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={toggleItem}
            />
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {rightColumn.map((item) => (
            <FaqAccordionCard
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={toggleItem}
            />
          ))}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div
        id="faq"
        className="scroll-mt-24 rounded-3xl border border-line bg-card px-6 py-12 sm:px-10 sm:py-16 lg:px-14"
      >
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-page py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{innerContent}</div>
    </section>
  );
}
