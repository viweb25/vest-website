import { SectionHeader } from '@/components/ui/section-header';
import Image from 'next/image';

export default function TechnologyEcosystem() {
  return (
    <section id="technology-ecosystem" className="relative w-full bg-white pt-12 sm:pt-16 pb-4 sm:pb-6 md:pb-10">
      <div className="text-center z-20 px-4 sm:px-8 w-full mb-2 relative">
        <SectionHeader
          eyebrow=""
          title="Technology & Engineering Ecosystem"
          description="The platforms, protocols and languages our engineers work with. Technologies are listed to show what our engineers work with. Listing does not imply official partnership, certification or authorisation."
          className="text-center flex flex-col items-center"
        />
      </div>
      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-8 -mt-4">
        {/* Desktop View (>= 768px): Horizontal Banner */}
        <div className="hidden md:block w-full">
          <Image
            src="/banners.png"
            alt="Technology Ecosystem"
            width={2112}
            height={744}
            className="w-full h-auto object-contain"
            quality={100}
            priority={false}
          />
        </div>

        {/* Mobile View (< 768px): Vertical Portrait Infographic */}
        <div className="block md:hidden w-full max-w-md mx-auto">
          <Image
            src="/Industrial Software and Intelligence Infographic.png"
            alt="Industrial Software and Intelligence Infographic"
            width={1024}
            height={1536}
            className="w-full h-auto object-contain rounded-2xl"
            quality={100}
            priority={false}
          />
        </div>
      </div>
    </section>
  );
}
