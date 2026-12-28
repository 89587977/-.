import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { CheckCircle2, Copy, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { StoreConfig } from '../../types';
import { useGalleryStore } from '../../store/useGalleryStore';
import { BottomSheet } from '../layout/BottomSheet';
import { copyText } from '../../utils/clipboard';

interface Props {
  config: StoreConfig;
}

export const ContactSheet: React.FC<Props> = ({ config }) => {
  const { showContact, setShowContact, contactHighlightCopy, showToast } = useGalleryStore();
  const [qrUrl, setQrUrl] = useState<string>('');

  useEffect(() => {
    if (!showContact) return;
    if (config.contacts.wechatQrImage) {
      setQrUrl(config.contacts.wechatQrImage);
      return;
    }
    QRCode.toDataURL(`WeChat:${config.contacts.wechatId}`, {
      width: 240,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: { dark: '#2C1B12', light: '#FFFFFF' },
    })
      .then(setQrUrl)
      .catch(() => {});
  }, [showContact, config]);

  const handleCopyWechat = async () => {
    const ok = await copyText(config.contacts.wechatId);
    showToast(ok ? `已复制微信号：${config.contacts.wechatId}` : '请长按下方微信号手动复制');
  };

  return (
    <BottomSheet
      open={showContact}
      onClose={() => setShowContact(false)}
      title="联系石小姐 · 预约到店品鉴"
      subtitle={config.businessHours}
      maxWidthClass="sm:max-w-md"
    >
      <div className="space-y-4">
        {contactHighlightCopy && (
          <div className="rounded-sm bg-[#7C2D28]/10 border-l-2 border-[#7C2D28] p-3 text-xs text-[#4A1714] flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#7C2D28]" />
            <div>
              <strong>意向清单已复制！</strong>
              <p className="text-[11px] text-[#4A3526] mt-0.5">
                ① 长按识别下方二维码加微信 → ② 打开聊天框粘贴发送 → ③ 核实实时行情与现货
              </p>
            </div>
          </div>
        )}

        {/* 微信名片 */}
        <div className="rounded-md bg-[#FAF4E8] border border-[#3B2518]/25 p-5 text-center">
          {qrUrl && (
            <img
              src={qrUrl}
              alt="微信二维码"
              className="w-44 h-44 mx-auto rounded-sm bg-white p-2 border border-[#3B2518]/20"
            />
          )}
          <div className="mt-3 text-xs text-[#6E5442]">微信号</div>
          <div className="font-display text-lg font-bold tracking-wide text-[#2C1B12]">
            {config.contacts.wechatId}
          </div>
          <button
            type="button"
            onClick={handleCopyWechat}
            className="mt-3 h-9 px-5 rounded-sm bg-[#3B2518] text-[#FAF3E5] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#7C2D28] transition"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>一键复制微信号</span>
          </button>
          <p className="mt-2 text-[10px] text-[#8A715D]">
            长按或微信扫一扫添加「石小姐名酒荟」咨询行情与现货
          </p>
        </div>

        {/* 电话与导航 */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${config.contacts.phone.replace(/[^0-9+]/g, '')}`}
            className="h-11 rounded-sm bg-[#FAF4E8] hover:bg-white border border-[#3B2518]/30 flex items-center justify-center gap-1.5 text-xs text-[#2C1B12] transition"
          >
            <Phone className="w-3.5 h-3.5 text-[#7C2D28]" />
            <span>拨打门店电话</span>
          </a>
          <a
            href={config.map.amapUrl}
            target="_blank"
            rel="noreferrer"
            className="h-11 rounded-sm bg-[#FAF4E8] hover:bg-white border border-[#3B2518]/30 flex items-center justify-center gap-1.5 text-xs text-[#2C1B12] transition"
          >
            <MapPin className="w-3.5 h-3.5 text-[#7C2D28]" />
            <span>高德地图导航</span>
          </a>
        </div>

        {/* 地址与合规声明 */}
        <div className="rounded-sm bg-[#E8D9BF]/70 border border-[#3B2518]/20 p-3.5 space-y-2 text-[11px] leading-relaxed text-[#4A3526]">
          <div className="flex items-start gap-2 text-[#2C1B12] font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#7C2D28] shrink-0 mt-0.5" />
            <span>{config.region}</span>
          </div>
          <div className="flex items-start gap-2 pt-2 border-t border-[#3B2518]/15">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7C2D28] shrink-0 mt-0.5" />
            <span>{config.complianceNotice}</span>
          </div>
        </div>
      </div>
    </BottomSheet>
  );
};
