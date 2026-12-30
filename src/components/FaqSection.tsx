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

export function FaqSection() {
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

  return (
    <section
      id="faq"
      className="bg-band scroll-mt-20 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left Dark Bento Category Selector Tile */}
          <div className="flex flex-col justify-between rounded-3xl border border-sas-slate-navy/60 bg-gradient-to-br from-[#061224] via-[#0B1E3B] to-[#0D274D] p-6 text-white sm:p-8 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-cyan-300">Tanya Jawab</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.12] tracking-tight text-white">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Ringkasan informasi penting seputar sistem pembayaran, implementasi, dan
                dukungan teknis.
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
                    className={`min-h-[46px] shrink-0 whitespace-nowrap rounded-xl px-5 py-2.5 text-left font-display text-sm font-semibold transition-all lg:w-full ${
                      isActive
                        ? 'bg-white text-[#07152B]'
                        : 'bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <a
              href="#form-penawaran"
              className="mt-6 inline-flex items-center gap-1.5 border-t border-white/15 pt-4 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 sm:text-sm"
            >
              <span>Masih ada pertanyaan? Konsultasi gratis →</span>
            </a>
          </div>

          {/* Right Dark Bento Accordion Container */}
          <div className="flex flex-col justify-center rounded-3xl border border-sas-slate-navy/60 bg-[#07152B] p-6 text-white sm:p-8 lg:col-span-8 lg:p-10">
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
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-cyan-300"
                    >
                      <span className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'border-cyan-300 bg-cyan-300 text-[#07152B]'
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
                        className="pb-6 pr-12 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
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
      </div>
    </section>
  );
}
