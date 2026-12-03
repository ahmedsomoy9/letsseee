import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { PhotoAssetConfig } from '../config/site';

interface SafePhotoFrameProps {
  photo: PhotoAssetConfig;
  variant?: 'card' | 'feature';
  className?: string;
}

export function SafePhotoFrame({
  photo,
  variant = 'feature',
  className = '',
}: SafePhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#F5EAEF] border border-[#E8D7DD] ${
        variant === 'card' ? 'p-2.5' : 'p-3 sm:p-4'
      } ${className}`}
    >
      {hasError ? (
        <div className="flex flex-col items-center justify-center text-center rounded-xl bg-[#FBF4F7] border border-dashed border-[#D8B8C4] px-6 py-14 min-h-[280px]">
          <ImageOff className="w-8 h-8 text-[#B35672] mb-3" />
          <p className="font-editorial text-xl text-[#382128] font-semibold">
            Photo placeholder
          </p>
          <p className="mt-1 text-xs text-[#6C4E57] max-w-xs leading-relaxed">
            Upload your photo to <span className="font-semibold">{photo.fileLocation}</span> to display it here automatically.
          </p>
        </div>
      ) : (
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-[#27181D]/5 flex items-center justify-center ${
            variant === 'card' ? 'h-80 sm:h-96' : 'max-h-[540px]'
          }`}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            loading={variant === 'card' ? 'lazy' : 'eager'}
            onError={() => setHasError(true)}
            className={`${
              variant === 'card'
                ? 'h-full w-full object-contain'
                : 'w-full max-h-[520px] object-contain'
            } rounded-lg transition-transform duration-500`}
          />
        </div>
      )}
    </div>
  );
}
