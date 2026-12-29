import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  icon?: LucideIcon;
  variant?: 'default' | 'amber' | 'emerald' | 'cyan' | 'rose';
  className?: string;
}

const VARIANT_STYLES = {
  default: {
    topRule: 'border-t-[#132620]',
    iconColor: 'text-[#4A5159]',
    valueText: 'text-[#17191C]'
  },
  amber: {
    topRule: 'border-t-[#A66E1A]',
    iconColor: 'text-[#A66E1A]',
    valueText: 'text-[#8C5810]'
  },
  emerald: {
    topRule: 'border-t-[#184E3B]',
    iconColor: 'text-[#184E3B]',
    valueText: 'text-[#184E3B]'
  },
  cyan: {
    topRule: 'border-t-[#1E3A5F]',
    iconColor: 'text-[#1E3A5F]',
    valueText: 'text-[#1E3A5F]'
  },
  rose: {
    topRule: 'border-t-[#9F2B2B]',
    iconColor: 'text-[#9F2B2B]',
    valueText: 'text-[#9F2B2B]'
  }
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subValue,
  trend,
  icon: Icon,
  variant = 'default',
  className = ''
}) => {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.default;

  return (
    <div
      className={`rounded bg-[#FFFDF9] border border-[#DDD7C8] border-t-2 ${styles.topRule} p-4 sm:p-5 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase font-semibold tracking-[0.08em] text-[#666E77]">
          {label}
        </span>
        {Icon && <Icon className={`w-4 h-4 shrink-0 ${styles.iconColor}`} />}
      </div>
      <div className={`mt-2 font-mono font-semibold text-xl sm:text-2xl tracking-tight ${styles.valueText}`}>
        {value}
      </div>
      {(subValue || trend) && (
        <div className="mt-1.5 flex items-center gap-2 text-xs text-[#4A5159]">
          {subValue && <span>{subValue}</span>}
          {trend && (
            <span
              className={`font-mono font-semibold ${
                trend.isPositive ? 'text-[#184E3B]' : 'text-[#9F2B2B]'
              }`}
            >
              {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
