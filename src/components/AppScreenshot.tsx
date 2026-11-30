interface AppScreenshotProps {
  darkSrc: string;
  lightSrc: string;
  theme: 'dark' | 'light';
  alt: string;
  shadow?: 'spotlight' | 'window';
  className?: string;
}

export function AppScreenshot({
  darkSrc,
  lightSrc,
  theme,
  alt,
  shadow = 'window',
  className = '',
}: AppScreenshotProps) {
  const src = theme === 'dark' ? darkSrc : lightSrc;

  return (
    <div
      className={`overflow-hidden rounded-2xl ${className}`}
      style={{
        boxShadow: shadow === 'spotlight' ? 'var(--shadow-spotlight)' : 'var(--shadow-window)',
      }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="eager"
        decoding="sync"
        className="block h-auto w-full select-none"
      />
    </div>
  );
}
