import React from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  variant?: 'dark' | 'parchment';
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'sm:max-w-xl',
  children,
}) => {
  const ref = React.useRef<HTMLDialogElement>(null);
  React.useLayoutEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[aria-label="关闭"]')?.focus();
    return () => {
      dialog.close();
      if (previous?.isConnected) previous.focus({preventScroll:true});
    };
  }, [open]);

  const dismiss = () => {
    const panel = ref.current?.firstElementChild;
    if (!panel || !panel.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return onClose();
    if (panel.hasAttribute('data-closing')) return;
    panel.setAttribute('data-closing','');
    const exit = panel.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px) scale(.98)'}],
      {duration:145,easing:'ease-in',fill:'forwards'});
    exit.onfinish = () => { if (panel.isConnected) onClose() };
  };
  if (!open) return null;

  return (
    <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();dismiss()}}
      className="museum-sheet fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#23160E]/60 backdrop-blur-[2px]"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90dvh] sm:max-h-[86vh] flex flex-col rounded-t-xl sm:rounded-lg overflow-hidden paper-sheet animate-sheet-up sm:animate-fade-scale`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-[#3B2518]/30" />
        </div>

        {(title || subtitle) && (
          <div className="flex items-start justify-between gap-3 px-5 pt-3 sm:pt-5 pb-3 border-b border-[#3B2518]/18 shrink-0">
            <div className="min-w-0">
              {title && (
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#2C1B12] truncate">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-xs mt-0.5 text-[#6E5442] truncate">{subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="关闭"
              className="shrink-0 w-9 h-9 rounded-sm flex items-center justify-center bg-[#3B2518]/8 text-[#362318] hover:bg-[#3B2518]/15 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="overflow-y-auto custom-scroll px-5 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </dialog>
  );
};
