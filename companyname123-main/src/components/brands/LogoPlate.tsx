import { useState } from 'react';

// Intrinsic sizes of the local logo files, so the browser can reserve their
// space before they load. Update when a logo file is replaced.
const LOGO_SIZES: Record<string, [number, number]> = {
  '/assets/logos/stc.svg': [1000, 500],
  '/assets/logos/nokia.svg': [170, 40],
  '/assets/logos/hp.webp': [480, 480],
  '/assets/logos/citi.svg': [300, 195],
  '/assets/logos/bt.svg': [2500, 1186],
  '/assets/logos/microsoft.webp': [216, 46],
  '/assets/oracle-logo.svg': [136, 18],
  '/assets/logos/goldman-sachs.webp': [480, 220],
  '/assets/logos/ericsson.webp': [480, 421],
  '/assets/logos/ibm.svg': [1075, 401],
  '/assets/logos/xerox.svg': [1000, 219],
  '/assets/logos/jpmorgan.svg': [300, 64],
  '/assets/avaya_red_logo_600x300.webp': [480, 240],
  '/assets/Cambium-Networks-Logo.webp': [480, 231],
  '/assets/logos/3cx.svg': [450, 164],
  '/assets/logos/patton.webp': [350, 140],
  '/assets/logos/iptechlabs.webp': [480, 38],
  '/assets/logos/jr-telephone.webp': [400, 134],
  '/assets/logos/fora.webp': [250, 63],
  '/assets/logos/kerpen.webp': [480, 120],
};

/**
 * White plate that shows a brand logo. Shows the brand name instead when there
 * is no logo or it fails to load.
 */
export default function LogoPlate({
  name,
  logo,
  className = '',
  imgClassName = 'max-h-[55%] max-w-[72%]',
}: {
  name: string;
  logo?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const size = logo ? LOGO_SIZES[logo] : undefined;

  return (
    <div className={`flex items-center justify-center bg-white ${className}`}>
      {failed || !logo ? (
        <span className="font-sans font-bold text-[#002C3D] text-sm sm:text-base text-center px-3 leading-tight">{name}</span>
      ) : (
        <img
          src={logo}
          alt={name}
          width={size?.[0]}
          height={size?.[1]}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`object-contain ${imgClassName}`}
        />
      )}
    </div>
  );
}
