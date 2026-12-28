import React, { useState } from 'react';
import { Copy, ImageDown, Minus, Plus, Trash2 } from 'lucide-react';
import type { StoreConfig } from '../../types';
import { useGalleryStore } from '../../store/useGalleryStore';
import { BottomSheet } from '../layout/BottomSheet';
import { copyText } from '../../utils/clipboard';
import { generateInquiryImage } from '../../utils/canvasPoster';

interface Props {
  config: StoreConfig;
}

export const InquirySheet: React.FC<Props> = ({ config }) => {
  const {
    showInquiry,
    setShowInquiry,
    inquiryItems,
    inquiryNote,
    setInquiryNote,
    updateInquiryQty,
    removeInquiryItem,
    clearInquiry,
    setShowContact,
    showToast,
  } = useGalleryStore();

  const [longImageUrl, setLongImageUrl] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleCopyList = async () => {
    const lines = [
      `【${config.storeName} · 意向询价清单】`,
      ...inquiryItems.map((i, idx) => {
        const price =
          i.product.priceDisplayMode === 'reference' && i.product.referencePrice
            ? `参考价¥${i.product.referencePrice}`
            : '私信询价';
        return `${idx + 1}. ${i.product.name}（${i.product.id}）× ${i.quantity}  [${price}]`;
      }),
    ];
    if (inquiryNote.trim()) {
      lines.push(`备注：${inquiryNote.trim()}`);
    }
    lines.push('请石小姐帮忙核实实时行情与门店现货，谢谢！');

    const ok = await copyText(lines.join('\n'));
    if (ok) {
      showToast('已复制清单，请识别二维码加微信粘贴发送');
      setShowInquiry(false);
      setShowContact(true, true);
    } else {
      showToast('复制失败，可改为生成询价长图保存发送');
    }
  };

  const handleGenerateImage = async () => {
    if (inquiryItems.length === 0) return;
    setGenerating(true);
    try {
      const url = await generateInquiryImage(inquiryItems, inquiryNote, config);
      setLongImageUrl(url);
    } catch {
      showToast('长图生成失败，请重试');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <BottomSheet
      open={showInquiry}
      onClose={() => {
        setLongImageUrl(null);
        setShowInquiry(false);
      }}
      title="意向清单"
      subtitle="无需登录 · 仅作意向沟通与到店预留参考"
      maxWidthClass="sm:max-w-lg"
    >
      {longImageUrl ? (
        <div className="text-center">
          <p className="text-xs text-[#7C2D28] font-medium mb-3">
            长按下方图片保存（或右键另存），发送至微信即可询价
          </p>
          <img
            src={longImageUrl}
            alt="意向询价长图"
            className="mx-auto w-full max-w-sm rounded-md border border-[#3B2518]/35 shadow-md"
          />
          <div className="mt-4 flex gap-2 justify-center">
            <button
              type="button"
              onClick={() => setLongImageUrl(null)}
              className="h-10 px-5 rounded-sm border border-[#3B2518]/30 text-xs text-[#362318]"
            >
              返回清单
            </button>
            <a
              href={longImageUrl}
              download="石小姐名酒荟-意向清单.png"
              className="seal-button h-10 px-5 rounded-sm text-xs font-medium inline-flex items-center gap-1.5"
            >
              <ImageDown className="w-3.5 h-3.5" />
              <span>下载图片</span>
            </a>
          </div>
        </div>
      ) : inquiryItems.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm text-[#6E5442]">清单为空。可在图鉴中点按加号添加藏品。</p>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiryItems.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-3 rounded-sm bg-[#FAF4E8] border border-[#3B2518]/20 p-3"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[10px] text-[#7C2D28] tracking-wider font-medium">
                  {product.id}
                </div>
                <div className="font-display text-sm font-bold text-[#2C1B12] truncate">
                  {product.name}
                </div>
                <div className="text-[11px] text-[#6E5442] mt-0.5">
                  {product.priceDisplayMode === 'reference' && product.referencePrice
                    ? `参考价 ¥${product.referencePrice.toLocaleString()}`
                    : '私信询价'}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => updateInquiryQty(product.id, -1)}
                  aria-label="减少数量"
                  className="w-7 h-7 rounded-sm bg-[#E8D9BF] hover:bg-[#DECBB0] text-[#2C1B12] flex items-center justify-center"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-semibold text-[#2C1B12]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateInquiryQty(product.id, 1)}
                  aria-label="增加数量"
                  className="w-7 h-7 rounded-sm bg-[#E8D9BF] hover:bg-[#DECBB0] text-[#2C1B12] flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeInquiryItem(product.id)}
                  aria-label="移除"
                  className="w-7 h-7 ml-1 rounded-sm text-[#8A715D] hover:text-[#7C2D28] flex items-center justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          <div>
            <label className="block text-[11px] text-[#5C4332] mb-1.5 font-medium">
              预算 / 送礼场景备注（选填）
            </label>
            <textarea
              value={inquiryNote}
              onChange={(e) => setInquiryNote(e.target.value)}
              rows={2}
              placeholder="例如：送长辈，预算 3000 左右，需要双瓶礼盒与贺卡..."
              className="w-full rounded-sm bg-[#FAF4E8] border border-[#3B2518]/30 px-3.5 py-2.5 text-xs text-[#2C1B12] placeholder:text-[#8A715D] focus:outline-none focus:border-[#7C2D28]"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={handleCopyList}
              className="seal-button flex-1 h-11 rounded-sm text-xs font-medium flex items-center justify-center gap-1.5 transition"
            >
              <Copy className="w-4 h-4" />
              <span>一键复制清单并加微信</span>
            </button>
            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateImage}
              className="h-11 px-4 rounded-sm bg-[#FAF4E8] hover:bg-white border border-[#3B2518]/35 text-xs text-[#2C1B12] flex items-center justify-center gap-1.5 transition"
            >
              <ImageDown className="w-4 h-4 text-[#7C2D28]" />
              <span>{generating ? '生成中...' : '生成询价长图'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={clearInquiry}
            className="w-full text-[11px] text-[#8A715D] hover:text-[#7C2D28] py-1"
          >
            清空全部意向商品
          </button>
        </div>
      )}
    </BottomSheet>
  );
};
