import React from 'react';
import { BookOpen } from 'lucide-react';
import type { GuideSection } from '../../types';
import { useGalleryStore } from '../../store/useGalleryStore';
import { BottomSheet } from '../layout/BottomSheet';

interface Props {
  guides: GuideSection[];
}

export const GuidesSheet: React.FC<Props> = ({ guides }) => {
  const { showGuides, setShowGuides, setShowContact } = useGalleryStore();

  return (
    <BottomSheet
      open={showGuides}
      onClose={() => setShowGuides(false)}
      title="选酒与品鉴指南"
      subtitle="新手送礼不踩雷 · 湖南宴请与私享搭配灵感"
      variant="parchment"
      maxWidthClass="sm:max-w-xl"
    >
      <div className="space-y-4">
        {guides.map((section) => (
          <section
            key={section.id}
            className="rounded-2xl bg-white/65 border border-gilt-700/18 p-4"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-gilt-600/15 text-[#7A540E] font-medium">
                <BookOpen className="w-3 h-3" />
                {section.tag}
              </span>
              <h3 className="font-display text-base font-semibold text-ink-dark">
                {section.title}
              </h3>
            </div>
            <p className="text-xs text-ink-soft mb-3">{section.summary}</p>
            <div className="space-y-2.5">
              {section.items.map((item) => (
                <div key={item.label} className="rounded-xl bg-parchment-100/80 p-3">
                  <div className="text-xs font-semibold text-[#6F4B0C]">{item.label}</div>
                  <div className="text-xs text-ink-dark/90 mt-1 leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <button
          type="button"
          onClick={() => {
            setShowGuides(false);
            setShowContact(true, false);
          }}
          className="gilt-button w-full h-11 rounded-full text-xs font-semibold transition"
        >
          拿不准？直接私信石小姐帮您配礼方案
        </button>
      </div>
    </BottomSheet>
  );
};
