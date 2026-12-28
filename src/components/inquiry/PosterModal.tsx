import React, { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import type { StoreConfig } from '../../types';
import { useGalleryStore } from '../../store/useGalleryStore';
import { BottomSheet } from '../layout/BottomSheet';
import { generateProductPoster } from '../../utils/canvasPoster';

interface Props {
  config: StoreConfig;
}

export const PosterModal: React.FC<Props> = ({ config }) => {
  const { posterProduct, setPosterProduct } = useGalleryStore();
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!posterProduct) {
      setImgUrl(null);
      return;
    }
    let active = true;
    setLoading(true);
    generateProductPoster(posterProduct, config)
      .then((url) => {
        if (active) setImgUrl(url);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [posterProduct, config]);

  return (
    <BottomSheet
      open={Boolean(posterProduct)}
      onClose={() => setPosterProduct(null)}
      title="藏品分享海报"
      subtitle="浅底深码高容错二维码 · 兼容 iOS 微信长按保存"
      maxWidthClass="sm:max-w-md"
    >
      <div className="text-center">
        {loading ? (
          <div className="py-20 flex flex-col items-center gap-3 text-[#6E5442] text-xs">
            <Loader2 className="w-7 h-7 animate-spin text-[#7C2D28]" />
            <span>正在印制分享海报...</span>
          </div>
        ) : imgUrl ? (
          <>
            <img
              src={imgUrl}
              alt="藏品分享海报"
              className="w-full max-w-[300px] mx-auto rounded-md border border-[#3B2518]/35 shadow-lg"
            />
            <p className="text-[11px] text-[#7C2D28] font-medium mt-3">
              手机端可长按上方海报直接保存或转发给好友
            </p>
            <a
              href={imgUrl}
              download={`${posterProduct?.id || 'poster'}.png`}
              className="seal-button mt-3 inline-flex items-center gap-1.5 h-10 px-6 rounded-sm text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>下载海报原图</span>
            </a>
          </>
        ) : null}
      </div>
    </BottomSheet>
  );
};
