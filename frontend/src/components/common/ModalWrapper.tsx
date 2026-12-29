import React, { ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

export interface ModalWrapperProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  badge?: string;
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const MAX_WIDTHS = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl'
};

export const ModalWrapper: React.FC<ModalWrapperProps> = ({
  isOpen,
  onClose,
  title,
  badge,
  children,
  maxWidth = 'lg'
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#17191C]/50 flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`rounded bg-[#FFFDF9] border border-[#C5BDA9] border-t-4 border-t-[#132620] w-full ${MAX_WIDTHS[maxWidth]} max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-xl`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#DDD7C8]">
          <div className="flex items-center gap-2.5">
            {badge && (
              <span className="px-2 py-0.5 rounded-sm bg-[#EFECE3] border border-[#D8D1C2] font-mono font-semibold text-[#17191C] text-xs">
                {badge}
              </span>
            )}
            <h3 className="font-editorial text-lg font-semibold text-[#17191C]">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#4A5159] hover:text-[#17191C] hover:bg-[#EFECE3] p-1.5 rounded transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};
