'use client';

import React from 'react';
import { Star, CheckCircle, ArrowUpRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { FlowSection } from '../ui/story-scroll';

const WEBSITE_APP_SHOWCASES = [
  {
    src: '/VEST ERP Dashboard Overview.png',
    alt: 'VEST ERP Dashboard Overview',
    cardClass:
      'top-0 left-[2%] xl:left-[5%] w-[min(56%,390px)] h-[215px] lg:h-[235px] z-10 -rotate-2 origin-bottom-left shadow-black/5',
  },
  {
    src: '/Timberpark Renovation Website Mockup.png',
    alt: 'Timberpark Renovation Website Mockup',
    cardClass:
      'top-[135px] right-0 w-[min(52%,350px)] h-[220px] lg:h-[240px] z-20 rotate-2 origin-bottom-right shadow-black/5',
  },
  {
    src: '/VEST Global Cargo Hero Showcase.png',
    alt: 'VEST Global Cargo Hero Showcase',
    cardClass:
      'top-[230px] left-[8%] xl:left-[12%] w-[min(52%,350px)] h-[220px] lg:h-[240px] z-30 -rotate-1 origin-top-left shadow-black/5',
  },
  {
    src: '/RK Builders Construction Hero Mockup.png',
    alt: 'RK Builders Construction Hero Mockup',
    cardClass:
      'top-[375px] left-[22%] xl:left-[30%] w-[min(48%,330px)] h-[205px] lg:h-[220px] z-40 rotate-1 origin-bottom-right shadow-black/10',
  },
  {
    src: '/VEST Travels_ Hidden Wonders.png',
    alt: 'VEST Travels Hidden Wonders',
    cardClass:
      'top-[500px] left-[2%] xl:left-[5%] w-[min(54%,375px)] h-[230px] lg:h-[250px] z-50 -rotate-1 origin-top-right shadow-black/10',
  },
  {
    src: '/VEST Fresh Grocery Website Mockup.png',
    alt: 'VEST Fresh Grocery Website Mockup',
    cardClass:
      'top-[540px] right-0 w-[min(60%,440px)] h-[215px] lg:h-[235px] z-40 rotate-2 origin-top-right shadow-black/10',
  },
  {
    src: '/VEST Living Furniture Showcase.png',
    alt: 'VEST Living Furniture Showcase',
    cardClass:
      'top-[340px] right-0 w-[min(52%,350px)] h-[220px] lg:h-[240px] z-[35] -rotate-2 origin-center shadow-black/5',
  },
];

const PAGE_REVIEWS: Record<
  | 'website-development'
  | 'mobile-app-development'
  | 'software-development'
  | 'cloud-ai'
  | 'digital-marketing',
  { quote: string; author: string; role: string }[]
> = {
  'website-development': [
    {
      quote:
        '"VEST Innovations rebuilt our corporate and project showcase site with sub-second load speeds. Inbound enquiries nearly doubled within two months of launch."',
      author: 'Karthik Subramanian',
      role: 'Timberpark Renovations',
    },
    {
      quote:
        '"From clean UI wireframes to live deployment, the VEST engineering team handled every revision seamlessly. Our website finally reflects the quality of our work."',
      author: 'Raghavendra Rao',
      role: 'RK Builders & Infrastructure',
    },
    {
      quote:
        '"Mobile-first layouts, sharp product visuals, and rock-solid reliability. VEST Innovations turned our outdated site into our highest-converting sales channel."',
      author: 'Meera Krishnan',
      role: 'VEST Global Cargo',
    },
  ],
  'mobile-app-development': [
    {
      quote:
        '"Our iOS and Android field-service app built by VEST Innovations works flawlessly even in low-network zones. Technician check-ins and dispatch tracking take seconds now."',
      author: 'Arvind Narayanan',
      role: 'Apex Fleet & Logistics',
    },
    {
      quote:
        '"The VEST mobile team delivered a remarkably smooth cross-platform app ahead of schedule. Live order tracking, alerts, and offline sync worked right out of the box."',
      author: 'Priya Dharshini',
      role: 'FreshCart Operations',
    },
    {
      quote:
        '"Rare to find mobile developers who understand both crisp UX and complex backend APIs. VEST Innovations nailed our customer booking app from day one."',
      author: 'Sanjay Mehta',
      role: 'Horizon Mobility Group',
    },
  ],
  'software-development': [
    {
      quote:
        '"Replacing disconnected spreadsheets with VEST Innovations\' custom ERP software saved our operations team over 15 hours every week across inventory and billing."',
      author: 'Venkatesh Iyer',
      role: 'Precision Forge Works',
    },
    {
      quote:
        '"VEST Innovations engineered a modular software suite tailored to our QA workflow. Role permissions, audit trails, and automated PDF reporting are effortless now."',
      author: 'Deepak Deshmukh',
      role: 'Meridian Manufacturing',
    },
    {
      quote:
        '"Their software architects documented every API and delivered clean, maintainable code with zero downtime during migration. Truly dependable engineering partners."',
      author: 'Ananya Bose',
      role: 'CoreGrid Instruments',
    },
  ],
  'cloud-ai': [
    {
      quote:
        '"Moving our workloads to AWS with VEST Innovations cut API latency in half and gave us automated scaling during peak demand without manual DevOps firefighting."',
      author: 'Siddharth Nair',
      role: 'Stratos Telemetry Systems',
    },
    {
      quote:
        '"The predictive maintenance AI pipeline VEST Innovations deployed flagged motor wear weeks before failure, saving us from an unscheduled assembly line shutdown."',
      author: 'Harishankar Pillai',
      role: 'Titan Industrial Automation',
    },
    {
      quote:
        '"From secure cloud microservices to real-time anomaly dashboards, VEST Innovations bridged our plant hardware and cloud analytics seamlessly."',
      author: 'Nandini Rajagopal',
      role: 'Spectra Energy Tech',
    },
  ],
  'digital-marketing': [
    {
      quote:
        '"Our core service pages moved from page four to top-three Google rankings within five months thanks to VEST Innovations\' technical SEO and content strategy."',
      author: 'Vikramaditya Menon',
      role: 'Menon Precision Tools',
    },
    {
      quote:
        '"The performance campaigns managed by VEST Innovations cut our cost per qualified B2B lead by 38% while doubling monthly consultation bookings."',
      author: 'Shruti Kulkarni',
      role: 'Verve Living Interiors',
    },
    {
      quote:
        '"Transparent reporting, sharp ad creatives, and steady organic growth. VEST Innovations feels like an in-house growth team rather than an outside agency."',
      author: 'Prakash Chawla',
      role: 'Chawla Engineering Corp',
    },
  ],
};

export function TestimonialsSection() {
  const pathname = usePathname();
  const isMarketing = pathname?.includes('digital-marketing');
  const isWebsiteOrApp =
    pathname?.includes('website-development') ||
    pathname?.includes('mobile-app-development');
  const pageKey = pathname?.includes('mobile-app-development')
    ? 'mobile-app-development'
    : pathname?.includes('software-development')
      ? 'software-development'
      : pathname?.includes('cloud-ai')
        ? 'cloud-ai'
        : pathname?.includes('digital-marketing')
          ? 'digital-marketing'
          : 'website-development';
  const reviews = PAGE_REVIEWS[pageKey];

  return (
    <FlowSection aria-label="What our clients say" style={{ backgroundColor: '#f5f4f0', color: '#0f172a' }}>
      <div className="max-w-[1400px] mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-0 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#E7651A] mb-4">What our clients say</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-[#0B2340]">
              Real messages, from <span className="text-[#E7651A] italic font-medium">real clients.</span>
            </h2>
          </div>
          <div className="max-w-xs lg:pt-2 lg:text-right">
            <div className="flex items-center lg:justify-end gap-1 mb-2 text-amber-500">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <span className="text-sm font-bold text-gray-900 ml-2">4.9 / 5 on Trustpilot</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              503 reviews across Google, Trustpilot and Facebook, the kind that don't come from a request form.
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="border-y border-gray-300/60 py-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-1">106</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Total Reviews</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-1">4.9</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Google ★</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-1">4.9</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Trustpilot ★</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-1">84%</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Facebook Recommend</p>
            </div>
          </div>
        </div>

        {/* Main Content (Cards + Text) */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 xl:gap-24 mb-20">

          {/* Left: Scattered Cards Collage */}
          {isMarketing ? (
            <div className="lg:w-[60%] relative min-h-[600px] sm:min-h-[700px] w-full hidden sm:block">
              {/* Card 1: WhatsApp (Top Left) */}
              <div className="absolute top-0 left-[5%] xl:left-[8%] w-[280px] shadow-xl shadow-black/5 overflow-hidden z-10 transform -rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-left rounded-2xl bg-[#e5f5ea] border border-[#d1e8d9]">
                <div className="p-4">
                  <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm text-xs text-gray-800 leading-relaxed relative">
                    Morning VEST team, just had a look at the dashboard. We've doubled enquiries this month and the new product page is outperforming the homepage. Can't quite believe it. Thank you 🙏
                    <div className="text-[9px] text-gray-400 text-right mt-1">08:42 ✓✓</div>
                  </div>
                </div>
              </div>

              {/* Card 2: Facebook (Top Right) */}
              <div className="absolute top-[130px] right-0 w-[300px] bg-white rounded-xl shadow-xl shadow-black/5 p-4 z-20 transform rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-right border border-gray-200">
                <p className="text-xs text-gray-800 leading-relaxed mb-3">
                  Can't recommend VEST Innovations enough for their help building a fresh new site and campaign for my business. The team went above & beyond, thanks again, 5 star service.
                </p>
                <div className="border-t border-gray-100 pt-2 flex items-center gap-4 text-gray-500 text-xs font-semibold">
                  <span className="flex items-center gap-1 text-[#1877f2]">👍 2</span>
                </div>
              </div>

              {/* Card 3: Google (Mid Left) */}
              <div className="absolute top-[220px] left-[12%] xl:left-[15%] w-[320px] bg-white rounded-xl shadow-xl shadow-black/5 p-4 z-30 transform -rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-top-left border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-[#fbbc05] text-sm">★★★★★</div>
                  <span className="text-[10px] text-gray-500">9 weeks ago</span>
                </div>
                <p className="text-xs text-gray-800 leading-relaxed">
                  VEST Innovations have done an amazing job. Great communication from start to finish, professional and offering the best advice. For me, there's no one else I would use. 10/10.
                </p>
              </div>

              {/* Card 4: WhatsApp (Mid Center) */}
              <div className="absolute top-[360px] left-[30%] xl:left-[35%] w-[260px] shadow-xl shadow-black/10 overflow-hidden z-40 transform rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-right rounded-2xl bg-[#e5f5ea] border border-[#d1e8d9]">
                <div className="p-4">
                  <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm text-xs text-gray-800 leading-relaxed relative">
                    Three new leads from Google overnight. Sales team is thrilled. Whatever you tweaked last Friday, keep doing it.
                    <div className="text-[9px] text-gray-400 text-right mt-1">07:11 ✓✓</div>
                  </div>
                </div>
              </div>

              {/* Card 5: Trustpilot (Bottom Left) */}
              <div className="absolute top-[480px] left-[5%] xl:left-[8%] w-[300px] bg-white rounded-xl shadow-xl shadow-black/10 p-5 z-50 transform -rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-top-right border border-gray-200">
                <div className="flex gap-0.5 mb-2">
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                </div>
                <p className="font-bold text-xs text-gray-900 mb-1">Reliable growth partner for years..</p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  VEST Innovations have done an outstanding job on our eCommerce growth. We've seen a huge lift in sales and lead conversions across every campaign.
                </p>
              </div>

              {/* Card 6: Trustpilot (Bottom Right) */}
              <div className="absolute top-[520px] right-0 w-[300px] bg-white rounded-xl shadow-xl shadow-black/10 p-5 z-40 transform rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-top-right border border-gray-200">
                <div className="flex gap-0.5 mb-2">
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                  <div className="bg-[#00b67a] text-white text-[10px] px-1 py-0.5 rounded-sm">★</div>
                </div>
                <p className="font-bold text-xs text-gray-900 mb-1">10 out of 10 on everything</p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  The website and the whole experience was absolutely top draw. They nailed the brief and any tweaks were never a problem.
                </p>
              </div>

              {/* Card 7: Google Review (Mid Right Gap) */}
              <div className="absolute top-[330px] right-0 w-[min(48%,310px)] bg-white rounded-xl shadow-xl shadow-black/5 p-4 z-[35] transform -rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-center border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-[#fbbc05] text-sm">★★★★★</div>
                </div>
                <p className="text-xs text-gray-800 leading-relaxed">
                  Exceptional quality and support. The team really understood our vision and delivered perfectly on time. Highly recommended.
                </p>
              </div>
            </div>
          ) : isWebsiteOrApp ? (
            <div className="lg:w-[60%] relative min-h-[650px] sm:min-h-[760px] w-full hidden sm:block">
              {WEBSITE_APP_SHOWCASES.map((item) => (
                <div
                  key={item.src}
                  className={`absolute ${item.cardClass} shadow-xl overflow-hidden transform hover:rotate-0 hover:scale-[1.03] hover:z-[60] transition-all duration-300 rounded-2xl bg-white border border-gray-200`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="lg:w-[60%] relative min-h-[600px] sm:min-h-[700px] w-full hidden sm:block">

              {/* Card 1: ERP Dashboard Image (Top Left) */}
              <div className="absolute top-0 left-[5%] xl:left-[8%] w-[320px] h-[220px] shadow-xl shadow-black/5 overflow-hidden z-10 transform -rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-left rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
                  alt="ERP Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 2: Office Workspace Image (Top Right) */}
              <div className="absolute top-[130px] right-0 w-[330px] h-[220px] shadow-xl shadow-black/5 overflow-hidden z-20 transform rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-right rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80"
                  alt="Workspace Collaboration"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 3: Dashboard Analytics Image (Mid Left) */}
              <div className="absolute top-[220px] left-[12%] xl:left-[15%] w-[350px] h-[220px] shadow-xl shadow-black/5 overflow-hidden z-30 transform -rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-top-left rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
                  alt="Analytics Dashboard"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 4: UI Design Image (Mid Center) */}
              <div className="absolute top-[360px] left-[30%] xl:left-[35%] w-[300px] h-[200px] shadow-xl shadow-black/10 overflow-hidden z-40 transform rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-bottom-right rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80"
                  alt="UI/UX Design"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 5: Mobile App Image (Bottom Left) */}
              <div className="absolute top-[480px] left-[5%] xl:left-[8%] w-[330px] h-[240px] shadow-xl shadow-black/10 overflow-hidden z-50 transform -rotate-1 hover:rotate-0 hover:z-[60] transition-transform origin-top-right rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=600&q=80"
                  alt="Mobile App Interface"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 6: Code Laptop Image (Bottom Right) */}
              <div className="absolute top-[520px] right-0 w-[330px] h-[220px] shadow-xl shadow-black/10 overflow-hidden z-40 transform rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-top-right rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80"
                  alt="Web Development Code"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card 7: Data Charts Image (Mid Right Gap) */}
              <div className="absolute top-[330px] right-0 w-[min(50%,320px)] h-[200px] shadow-xl shadow-black/5 overflow-hidden z-[35] transform -rotate-2 hover:rotate-0 hover:z-[60] transition-transform origin-center rounded-2xl bg-white border border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80"
                  alt="Business Data Charts"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}


          {/* Mobile version of cards (simple stack) */}
          <div className="sm:hidden flex flex-col gap-6 w-full">
            {reviews.slice(0, 2).map((item) => (
              <div key={item.author} className="bg-white rounded-xl p-4 border border-gray-200">
                <div className="flex text-[#fbbc05] text-xs mb-1">★★★★★</div>
                <p className="font-bold text-sm mb-1 text-gray-900">{item.author}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">{item.role}</p>
                <p className="text-sm text-gray-800">{item.quote}</p>
              </div>
            ))}
          </div>

          {/* Right: Text Testimonials */}
          <div className="lg:w-[40%] flex flex-col justify-start space-y-5 lg:space-y-6 pl-0 lg:pl-10 border-l-0 lg:border-l border-gray-300/60 self-start">
            {reviews.map((item, idx) => (
              <div key={item.author} className={idx > 0 ? 'pt-5 lg:pt-6 border-t border-gray-300/60' : undefined}>
                <p className="text-sm text-gray-700 font-medium leading-relaxed mb-2">
                  {item.quote}
                </p>
                <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                  <span className="text-gray-900">{item.author}</span> / {item.role}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Footer CTA */}
        <div className="border-t border-gray-300/60 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6 mt-16 lg:mt-32">
          <h3 className="text-2xl md:text-3xl font-medium text-gray-800 max-w-md">
            Want a message like this in your inbox?
          </h3>
          <button className="inline-flex items-center justify-center gap-2 border-1.5 border-[#0B2340] hover:border-[#E7651A] bg-transparent hover:bg-transparent text-[#0B2340] hover:text-[#E7651A] font-extrabold text-xs sm:text-sm uppercase tracking-[0.12em] rounded-none py-3.5 px-7 transition-all w-full sm:w-auto text-center shrink-0 shadow-none group">
            Book your free consultation
            <ArrowUpRight className="w-4 h-4 text-[#0B2340] group-hover:text-[#E7651A] transition-colors" />
          </button>
        </div>
      </div>
    </FlowSection>
  );
}
