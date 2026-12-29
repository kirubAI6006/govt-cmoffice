import React, { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  icon?: LucideIcon;
  actions?: ReactNode;
  gradientFrom?: string;
  gradientTo?: string;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  badgeText,
  icon: Icon,
  actions,
  className = ''
}) => {
  return (
    <div className={`border-b border-[#DDD7C8] pb-5 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          {badgeText && (
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-medium uppercase tracking-[0.12em] text-[#A66E1A] mb-1.5">
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{badgeText}</span>
            </div>
          )}
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#17191C] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-[#4A5159] mt-1 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  );
};
