import React from 'react';

interface AcrylicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  specular?: boolean;
  children: React.ReactNode;
}

export function AcrylicCard({
  strong = false,
  specular = true,
  className = '',
  children,
  ...rest
}: AcrylicCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] ${
        strong ? 'refractive-acrylic-strong' : 'refractive-acrylic'
      } ${className}`}
      {...rest}
    >
      {specular && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/55 via-white/15 to-transparent"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
