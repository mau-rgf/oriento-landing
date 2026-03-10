import * as React from 'react';
import { cn } from '@/lib/utils';

// Cores do Oriento Pro
const ORIENTO_COLORS = {
  active: '#8B5CF6',
  activeText: '#FFFFFF',
};

export interface TabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface TabsOrientoProps {
  tabs: TabItem[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TabsOriento({ tabs, value, onChange, className, size = 'sm' }: TabsOrientoProps) {
  const activeIndex = tabs.findIndex((tab) => tab.value === value);
  const tabCount = tabs.length;

  // Tamanhos baseados no size prop
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-5 py-2.5',
  };

  return (
    <div className={cn('w-full bg-muted/30 p-1 rounded-lg flex relative', className)}>
      {/* Sliding indicator */}
      <div
        className="absolute top-1 bottom-1 rounded-md transition-all duration-200 ease-out pointer-events-none"
        style={{
          width: `calc(${100 / tabCount}% - 4px)`,
          left: `calc(${activeIndex} * ${100 / tabCount}% + 2px)`,
          backgroundColor: ORIENTO_COLORS.active,
        }}
      />

      {/* Tab buttons */}
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        const isDisabled = tab.disabled;

        return (
          <button
            key={tab.value}
            onClick={() => !isDisabled && onChange(tab.value)}
            disabled={isDisabled}
            className={cn(
              'flex-1 rounded-md font-medium transition-colors duration-150 relative z-10 cursor-pointer',
              'flex items-center justify-center gap-1.5',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              sizeStyles[size],
            )}
            style={{
              color: isActive ? ORIENTO_COLORS.activeText : undefined,
            }}
            onMouseDown={(e) => {
              if (!isDisabled) {
                e.currentTarget.style.transform = 'scale(0.97)';
              }
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

// Componente para conteúdo das tabs (opcional, para facilitar uso)
export interface TabsOrientoContentProps {
  value: string;
  activeValue: string;
  children: React.ReactNode;
  className?: string;
}

export function TabsOrientoContent({ value, activeValue, children, className }: TabsOrientoContentProps) {
  if (value !== activeValue) return null;

  return <div className={cn('mt-3', className)}>{children}</div>;
}
