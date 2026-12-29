import React from 'react';

export type StatusVariant =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'purple';

export interface StatusBadgeProps {
  label: string;
  variant?: StatusVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

const BADGE_STYLES: Record<StatusVariant, { bg: string; text: string; dot: string }> = {
  success: {
    bg: 'bg-[#EDF6F1] border-[#BBD9CA]',
    text: 'text-[#184E3B]',
    dot: 'bg-[#184E3B]'
  },
  warning: {
    bg: 'bg-[#FBF4E6] border-[#E5D2AE]',
    text: 'text-[#8C5810]',
    dot: 'bg-[#A66E1A]'
  },
  danger: {
    bg: 'bg-[#FCF0F0] border-[#E5BABA]',
    text: 'text-[#9F2B2B]',
    dot: 'bg-[#9F2B2B]'
  },
  info: {
    bg: 'bg-[#EFF4FA] border-[#C5D6E8]',
    text: 'text-[#1E3A5F]',
    dot: 'bg-[#1E3A5F]'
  },
  purple: {
    bg: 'bg-[#F5F0F9] border-[#D8C7E5]',
    text: 'text-[#5B3775]',
    dot: 'bg-[#5B3775]'
  },
  neutral: {
    bg: 'bg-[#EFECE3] border-[#D8D1C2]',
    text: 'text-[#4A5159]',
    dot: 'bg-[#666E77]'
  }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'sm',
  dot = false,
  className = ''
}) => {
  const styles = BADGE_STYLES[variant] || BADGE_STYLES.neutral;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm font-mono font-semibold border uppercase tracking-wider ${sizeClasses} ${styles.bg} ${styles.text} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />}
      <span>{label}</span>
    </span>
  );
};
