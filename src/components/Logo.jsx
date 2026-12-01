import { icons, brandColor } from '../data/icons';

export default function Logo({ id, size = 24, color, title, className = '' }) {
  const icon = icons[id];
  if (!icon) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`logo ${className}`}
      fill={color || brandColor(id)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={icon.path} />
    </svg>
  );
}
