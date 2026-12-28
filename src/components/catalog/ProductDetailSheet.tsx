import React from 'react';
import { MessageCircle, Plus, Share2, ShieldAlert } from 'lucide-react';
import { CATEGORY_LABELS } from '../../types';
import type { StoreConfig } from '../../types';
import { useGalleryStore } from '../../store/useGalleryStore';
import { BottomSheet } from '../layout/BottomSheet';
import { ProductArtwork } from '../common/ProductArtwork';
import { playSoftClick } from '../../utils/audio';

interface Props {
  config: StoreConfig;
}

export const ProductDetailSheet: React.FC<Props> = ({ config }) => {
  const {
    selectedProduct,
    setSelectedProduct,
    addInquiryItem,
    setShowContact,
    setPosterProduct,
    soundEnabled,
  } = useGalleryStore();

  const viewer = React.useRef<HTMLDialogElement>(null);
  const quantity = useGalleryStore(s=>s.inquiryItems.find(item=>item.product.id===selectedProduct?.id)?.quantity);
  const p = selectedProduct;
  const posterDisabled = !p || p.disablePoster || p.category === 'tobacco';

  return (
    <BottomSheet
      open={Boolean(p)}
      onClose={() => setSelectedProduct(null)}
      title={p?.name}
      subtitle={p ? `${CATEGORY_LABELS[p.category]} · ${p.origin} · 编号 ${p.id}` : ''}
      variant="parchment"
      maxWidthClass="sm:max-w-2xl"
    >
      {p && (
        <div className="grid sm:grid-cols-[220px_1fr] gap-5">
          {/* 左侧视觉 */}
          {p.image ? <>
            <button className="inspect" aria-label="放大原图" onClick={()=>viewer.current?.showModal()}>
              <img src={p.image} alt={p.name}/><span>查看大图</span>
            </button>
            <dialog className="viewer" ref={viewer} aria-label={p.name+'原图'} onClick={e=>{e.stopPropagation(); viewer.current?.close()}}>
              <button aria-label="关闭大图">完成</button><img src={p.image} alt={p.name}/>
            </dialog>
          </> : <div className="aspect-square"><ProductArtwork product={p}/></div>}

          {/* 右侧宣纸详情 */}
          <div className="flex flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#3B2518]/18">
              <div>
                <span className="text-lg sm:text-xl font-bold text-[#7C2D28]">
                  {p.priceDisplayMode === 'reference' && p.referencePrice
                    ? `参考价 ¥${p.referencePrice.toLocaleString()}`
                    : p.inquiryText}
                </span>
                {p.priceDisplayMode === 'inquiry' && (
                  <p className="text-[11px] text-[#6E5442] mt-0.5">
                    实时行情随年份/批次波动，欢迎私信询问价格
                  </p>
                )}
              </div>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#3B2518]/8 text-[#4A3526] border border-[#3B2518]/20">
                {p.brand}
              </span>
            </div>

            {/* 规格参数 */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-3">
              {Object.entries(p.specs).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-xl bg-white/55 border border-gilt-700/15 px-3 py-2"
                >
                  <div className="text-[10px] text-ink-soft">{k}</div>
                  <div className="text-xs font-semibold text-ink-dark mt-0.5">{v}</div>
                </div>
              ))}
            </div>

            {/* 风味与送礼标签 */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {p.flavorTags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2.5 py-0.5 rounded-full bg-walnut-900/10 text-ink-dark"
                >
                  #{t}
                </span>
              ))}
              {p.giftTags.map((t) => (
                <span
                  key={t}
                  className="text-[11px] px-2.5 py-0.5 rounded-full bg-gilt-500/20 text-[#7A540E]"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* 店长推荐语 */}
            <div className="rounded-2xl bg-white/60 border border-gilt-700/15 p-3 text-xs leading-relaxed text-ink-dark">
              <span className="font-semibold text-[#8A5A0F]">石小姐推荐：</span>
              {p.ownerNote}
            </div>

            {/* 合规免责提示 */}
            {posterDisabled && (
              <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#7A3A1E] bg-[#7A3A1E]/10 rounded-xl px-3 py-2">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>本品类按合规要求不支持生成对外分享海报，请到店实看查验。</span>
              </div>
            )}

            {!p.image && (
              <div className="mt-2.5 text-[10px] text-[#6E5442] bg-[#E8D9BF]/60 rounded-lg px-2.5 py-1.5 border border-[#3B2518]/15">
                提示：此图为示意图，请以门店实物为准。
              </div>
            )}

            <p className="mt-2 text-[10px] text-[#6E5442] leading-relaxed">
              {config.disclaimer}
            </p>

            {/* 底部操作按钮 */}
            <div className="mt-4 pt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  playSoftClick(soundEnabled);
                  addInquiryItem(p);
                }}
                className="gilt-button flex-1 min-w-[140px] h-11 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4" />
                <span>{quantity?'已添加 '+quantity+' 件，再加一件':'加入意向清单'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSoftClick(soundEnabled);
                  setSelectedProduct(null);
                  setShowContact(true, false);
                }}
                className="h-11 px-4 rounded-full bg-walnut-900 text-gilt-300 text-xs font-medium flex items-center gap-1.5 hover:bg-walnut-800 transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>私信询价</span>
              </button>

              {location.protocol !== "file:" && !posterDisabled && (
                <button
                  type="button"
                  onClick={() => {
                    playSoftClick(soundEnabled);
                    setPosterProduct(p);
                  }}
                  className="h-11 px-4 rounded-full bg-white/75 border border-gilt-700/25 text-ink-dark text-xs font-medium flex items-center gap-1.5 hover:bg-white transition"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>生成海报</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </BottomSheet>
  );
};
