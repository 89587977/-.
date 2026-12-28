import React, { useEffect, useRef } from 'react';
import type { Product } from '../../types';
import { drawSkuIllustration } from '../../utils/skuBottleTextures';

interface Props {
  product: Product;
  className?: string;
}

/**
 * 优先渲染真实实物/官方规格图 product.image（等比完整展示，不裁切参数）；
 * 区分「系列总览」与「单品」角标；无实拍图时显示对应 SKU 纸艺辨识示意图。
 */
export const ProductArtwork: React.FC<Props> = ({ product, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (product.image || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    drawSkuIllustration(ctx, 240, 312, product);
  }, [product]);

  if (product.image) {
    return (
      <div className={`relative w-full h-full bg-[#FBF8F2] overflow-hidden ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain p-1.5"
        />
        <span className="absolute top-2 left-2 text-[10px] tracking-wider px-2 py-0.5 rounded-sm bg-[#FAF4E8]/95 text-[#3B2518] border border-[#3B2518]/25 font-medium">
          {product.id}
        </span>
        {product.isSeriesOverview ? (
          <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-sm bg-[#7C2D28] text-[#FAF3E5] font-medium">
            系列总览
          </span>
        ) : product.series ? (
          <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-sm bg-[#3B2518]/85 text-[#FAF3E5]">
            {product.series}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full bg-[#E8DAC1] overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        width={240}
        height={312}
        className="w-full h-full object-contain"
        aria-label={`${product.name} 辨识示意图`}
      />
      <span className="absolute top-2.5 left-2.5 text-[10px] tracking-wider px-2 py-0.5 rounded-sm bg-[#FAF4E8] text-[#3B2518] border border-[#3B2518]/30 font-medium">
        {product.id}
      </span>
      <span className="absolute bottom-2 right-2 text-[9px] px-1.5 py-0.5 rounded-sm bg-[#3B2518]/75 text-[#FAF3E5]">
        示意图 · 实拍待补
      </span>
    </div>
  );
};
