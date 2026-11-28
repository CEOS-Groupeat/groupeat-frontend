import type { CSSProperties } from 'react';

const iconColors = {
  default: 'text-v2-icon-default',
  subtle: 'text-v2-icon-subtle',
  subtlest: 'text-v2-icon-subtlest',
  brand: 'text-v2-icon-brand',
  disabled: 'text-v2-icon-disabled',
  star: 'text-v2-icon-star',
  inverse: 'text-v2-icon-inverse',
} as const;

type IconWrapperProps = {
  name: string;
  size?: 12 | 14 | 16 | 20 | 24 | 32;
  color?: keyof typeof iconColors;
  label?: string;
};

export function IconWrapper({
  name,
  size = 24,
  color = 'default',
  label,
}: IconWrapperProps) {
  const mask = `url("/icons/v2/${encodeURIComponent(name)}.svg") center / contain no-repeat`;

  const style: CSSProperties = {
    width: size,
    height: size,
    backgroundColor: 'currentColor',
    mask,
    WebkitMask: mask,
  };

  return (
    <span
      className={`inline-block shrink-0 ${iconColors[color]}`}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
