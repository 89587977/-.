import React, { useEffect, useState } from 'react';
import type { GuideSection, Product, StoreConfig } from './types';
import { useGalleryStore } from './store/useGalleryStore';
import { startAmbientMusic, stopAmbientMusic, suspendAudio, unlockAudio } from './utils/audio';
import { AgeGate } from './components/layout/AgeGate';
import { TopNav } from './components/layout/TopNav';
import { CatalogView } from './components/catalog/CatalogView';
import { ProductDetailSheet } from './components/catalog/ProductDetailSheet';
import { InquirySheet } from './components/inquiry/InquirySheet';
import { PosterModal } from './components/inquiry/PosterModal';
import { ContactSheet } from './components/inquiry/ContactSheet';
import { GuidesSheet } from './components/guides/GuidesSheet';

export function App() {
  const [config, setConfig] = useState<StoreConfig | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [guides, setGuides] = useState<GuideSection[]>([]);
  const [error, setError] = useState<string | null>(null);

  const {
    toastMessage,
    ageVerified,
    soundEnabled,
    setSelectedProduct,
  } = useGalleryStore();

  // 加载纯静态 JSON 数据
  useEffect(() => {
    Promise.all([
      fetch('/data/store-config.json').then((r) => r.json()),
      fetch('/data/products.json').then((r) => r.json()),
      fetch('/data/guides.json').then((r) => r.json()),
    ])
      .then(([cfg, prods, gds]) => {
        setConfig(cfg);
        setProducts(prods);
        setGuides(gds);

        const sku = new URLSearchParams(location.search).get('sku')?.trim().toUpperCase();
        if (sku) {
          const hit = (prods as Product[]).find((p) => p.id.toUpperCase() === sku);
          if (hit) setSelectedProduct(hit);
        }
      })
      .catch(() => {
        setError('图鉴数据加载失败，请刷新重试。');
      });
  }, [setSelectedProduct]);

  // 随音效开关启停轻柔背景音乐，切后台自动静音
  useEffect(() => {
    if (ageVerified && soundEnabled && !document.hidden) {
      unlockAudio();
      startAmbientMusic(true);
    } else {
      stopAmbientMusic();
    }
  }, [ageVerified, soundEnabled]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        suspendAudio();
      } else if (ageVerified && soundEnabled) {
        unlockAudio();
        startAmbientMusic(true);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [ageVerified, soundEnabled]);

  if (error || !config) return <div className="status" role="status">{error ?? '正在载入藏品图鉴…'}</div>;
  if (!ageVerified) return <AgeGate />;

  return (
    <div className="museum relative h-full w-full overflow-hidden">
      <TopNav storeName={config.storeName} />

      <CatalogView products={products} />
      <ProductDetailSheet config={config} />
      <InquirySheet config={config} />
      <PosterModal config={config} />
      <ContactSheet config={config} />
      <GuidesSheet guides={guides} />


      {/* 轻提示 Toast */}
      {toastMessage && (
        <div className="notice" role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
