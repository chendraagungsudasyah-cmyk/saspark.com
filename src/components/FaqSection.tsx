import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/companyData';

type FaqCategoryId = 'umum' | 'layanan' | 'kerjasama';

const FAQ_CATEGORIES: { id: FaqCategoryId; label: string; itemIds: string[] }[] = [
  {
    id: 'umum',
    label: 'Umum',
    itemIds: ['faq-cashless', 'faq-offline'],
  },
  {
    id: 'layanan',
    label: 'Layanan',
    itemIds: ['faq-security', 'faq-hardware'],
  },
  {
    id: 'kerjasama',
    label: 'Kerjasama',
    itemIds: ['faq-install', 'faq-sla'],
  },
];

interface FaqSectionProps {
  embedded?: boolean;
}

export function FaqSection({ embedded = false }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>('umum');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const selectedCategoryObj =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategory) ?? FAQ_CATEGORIES[0];

  const visibleItems = FAQ_ITEMS.filter((item) =>
    selectedCategoryObj.itemIds.includes(item.id),
  );

  const handleSelectCategory = (catId: FaqCategoryId) => {
    setActiveCategory(catId);
    const nextCat = FAQ_CATEGORIES.find((c) => c.id === catId);
    setOpenId(nextCat?.itemIds[0] ?? null);
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const content = (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
      {/* Left BRI Navy Category Selector Tile */}
      <div className="flex flex-col justify-between rounded-3xl border border-[#134478]/70 bg-gradient-to-br from-[#001733] via-[#002D62] to-[#004A8F] p-6 text-white sm:p-8 lg:col-span-4">
        <div>
          <p className="text-xs font-semibold text-[#FFAF66]">Tanya Jawab</p>
          <h3 className="mt-2 text-balance font-display text-[clamp(1.45rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-tight text-white">
            Pertanyaan Umum
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
            Ringkasan informasi penting seputar pembayaran cashless, keamanan ANPR,
            pemasangan perangkat, dan layanan teknis 24/7.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Kategori pertanyaan umum"
          className="mt-7 flex flex-row gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
        >
          {FAQ_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCategory(category.id)}
                className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-5 py-2.5 text-left font-display text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220] lg:w-full ${
                  isActive
                    ? 'bg-[#F58220] text-[#001C3E]'
                    : 'bg-white/10 text-blue-50 hover:bg-white/20 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <a
          href="#form-penawaran"
          className="mt-6 inline-flex min-h-[40px] items-center border-t border-white/15 pt-4 text-xs font-semibold text-[#8DC9FF] transition-colors hover:text-white sm:text-sm"
        >
          Masih ada pertanyaan? Konsultasi gratis
        </a>
      </div>

      {/* Right BRI Navy Accordion Container */}
      <div className="flex flex-col justify-center rounded-3xl border border-[#134478]/70 bg-[#001C3E] p-6 text-white sm:p-8 lg:col-span-8 lg:p-10">
        <div className="divide-y divide-white/15 border-y border-white/15">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#8DC9FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F58220] sm:py-6"
                >
                  <span className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#F58220] bg-[#F58220] text-[#001C3E]'
                        : 'border-white/30 bg-transparent text-white'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="pb-6 pr-10 text-sm leading-relaxed text-blue-100/90 sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div id="faq" className="scroll-mt-24">
        {content}
      </div>
    );
  }

  return (
    <section id="faq" className="bg-band scroll-mt-20 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{content}</div>
    </section>
  );
}
