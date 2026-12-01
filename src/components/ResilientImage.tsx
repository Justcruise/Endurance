import {useState} from 'react';
import {Camera} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  style,
  loading = 'eager',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#19191E] via-[#121216] to-[#08080A] p-6 text-center ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <Camera className="mb-3 h-7 w-7 text-[#D4AF37]/70" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#F5F2EB]">{title || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      style={style}
      className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
