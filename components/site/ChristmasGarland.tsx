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
    <Image
      src="/images/christmas-garland.png"
      alt=""
      width={1441}
      height={70}
      sizes="100vw"
      priority
      aria-hidden="true"
      className="pointer-events-none select-none absolute left-0 top-[72px] md:top-[132px] w-full h-auto z-40"
      style={top !== undefined ? { top } : undefined}
    />
  );
}
