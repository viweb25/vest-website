'use client';

import Image from 'next/image';

interface ChristmasGarlandProps {
  /** Distance in pixels from the top of the page (overrides responsive menu offset when set). */
  top?: number;
}

/**
 * Full-width decorative Christmas pine garland with fairy lights and ornaments,
 * anchored directly below the top navigation bar across every page.
 */
export default function ChristmasGarland({ top }: ChristmasGarlandProps) {
  return (
    <>
      <Image
        src="/images/christmas-garland.png"
        alt=""
        width={1441}
        height={70}
        sizes="100vw"
        priority
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 top-[102px] sm:top-[114px] md:top-[122px] lg:top-[128px] w-full h-[48px] sm:h-[64px] md:h-[82px] lg:h-[96px] xl:h-[108px] object-cover object-center z-40"
        style={top !== undefined ? { top } : undefined}
      />

      {/* Mobile Corner Hanging Ornaments (Left & Mirrored Right) */}
      <Image
        src="/images/christmas-corner-hanging.png"
        alt=""
        width={885}
        height={884}
        priority
        aria-hidden="true"
        className="md:hidden pointer-events-none select-none absolute left-0 top-[110px] sm:top-[124px] w-[74px] min-[375px]:w-[86px] sm:w-[104px] h-auto z-40"
        style={top !== undefined ? { top: top + 8 } : undefined}
      />
      <Image
        src="/images/christmas-corner-hanging.png"
        alt=""
        width={885}
        height={884}
        priority
        aria-hidden="true"
        className="md:hidden pointer-events-none select-none absolute right-0 top-[110px] sm:top-[124px] w-[74px] min-[375px]:w-[86px] sm:w-[104px] h-auto -scale-x-100 z-40"
        style={top !== undefined ? { top: top + 8 } : undefined}
      />
    </>
  );
}
