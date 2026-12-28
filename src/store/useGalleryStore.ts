import { create } from 'zustand';
import type { InquiryItem, Product } from '../types';

const STORAGE_KEY = 'miss_shi_inquiry_v1';
const AGE_KEY = 'miss_shi_age_verified_v1';

function loadInquiry(): InquiryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(items: InquiryItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // 忽略隐私模式配额错误
  }
}

function loadAgeVerified(): boolean {
  try {
    return sessionStorage.getItem(AGE_KEY) === 'true';
  } catch {
    return false;
  }
}

interface GalleryState {
  ageVerified: boolean;
  selectedProduct: Product | null;
  inquiryItems: InquiryItem[];
  inquiryNote: string;
  soundEnabled: boolean;

  // Modals / Sheets
  showInquiry: boolean;
  showContact: boolean;
  showGuides: boolean;
  contactHighlightCopy: boolean;
  posterProduct: Product | null;

  // Toast
  toastMessage: string | null;

  // Actions
  verifyAge: () => void;
  setSelectedProduct: (product: Product | null) => void;
  toggleSound: () => void;

  addInquiryItem: (product: Product) => void;
  updateInquiryQty: (productId: string, delta: number) => void;
  removeInquiryItem: (productId: string) => void;
  clearInquiry: () => void;
  setInquiryNote: (note: string) => void;

  setShowInquiry: (show: boolean) => void;
  setShowContact: (show: boolean, highlightCopy?: boolean) => void;
  setShowGuides: (show: boolean) => void;
  setPosterProduct: (product: Product | null) => void;
  showToast: (msg: string) => void;
}

let toastTimer: number | null = null;

export const useGalleryStore = create<GalleryState>((set, get) => ({
  ageVerified: loadAgeVerified(),
  selectedProduct: null,
  inquiryItems: loadInquiry(),
  inquiryNote: '',
  soundEnabled: false,

  showInquiry: false,
  showContact: false,
  showGuides: false,
  contactHighlightCopy: false,
  posterProduct: null,
  toastMessage: null,

  verifyAge: () => {
    try {sessionStorage.setItem(AGE_KEY,'true')} catch {}
    set({ageVerified:true})
  },

  setSelectedProduct: (product) => set({ selectedProduct: product }),

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  addInquiryItem: (product) => {
    const current = get().inquiryItems;
    const exists = current.find((i) => i.product.id === product.id);
    const next = exists
      ? current.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      : [...current, { product, quantity: 1 }];
    saveInquiry(next);
    set({ inquiryItems: next });
    get().showToast(`已加入意向清单：${product.name}`);
  },

  updateInquiryQty: (productId, delta) => {
    const next = get()
      .inquiryItems.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
      )
      .filter((i) => i.quantity > 0);
    saveInquiry(next);
    set({ inquiryItems: next });
  },

  removeInquiryItem: (productId) => {
    const next = get().inquiryItems.filter((i) => i.product.id !== productId);
    saveInquiry(next);
    set({ inquiryItems: next });
  },

  clearInquiry: () => {
    saveInquiry([]);
    set({ inquiryItems: [] });
  },

  setInquiryNote: (note) => set({ inquiryNote: note }),

  setShowInquiry: (show) => set({ showInquiry: show }),
  setShowContact: (show, highlightCopy = false) =>
    set({ showContact: show, contactHighlightCopy: highlightCopy }),
  setShowGuides: (show) => set({ showGuides: show }),
  setPosterProduct: (product) => set({ posterProduct: product }),

  showToast: (msg) => {
    if (toastTimer) window.clearTimeout(toastTimer);
    set({ toastMessage: msg });
    toastTimer = window.setTimeout(() => {
      set({ toastMessage: null });
    }, 2400);
  },
}));
