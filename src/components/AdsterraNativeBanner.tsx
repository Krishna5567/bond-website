'use client';

import React from 'react';
import Script from 'next/script';
import { ADSTERRA } from '@/lib/adsterra';

/** Renders the Adsterra 4:1 Native Banner alongside a Smartlink partner CTA. */
const AdsterraNativeBanner = React.memo(function AdsterraNativeBanner() {
  return (
    <section aria-label="Sponsored partner resources" className="max-w-5xl mx-auto px-4 sm:px-8 py-6">
      <div className="bg-[#111916] border border-[#1B3B2B] rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#1B3B2B]/80">
          <div className="flex items-center gap-2.5">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#162920] text-[#10B981] border border-[#1B3B2B]">
              Sponsored
            </span>
            <span className="text-xs text-[#9CA3AF]">
              Featured AI &amp; Developer Resources
            </span>
          </div>

          <a
            href={ADSTERRA.smartlinkUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="px-3.5 py-1.5 rounded-xl bg-[#162920] hover:bg-[#1B3B2B] border border-[#1B3B2B] hover:border-[#00A86B] text-xs font-semibold text-[#10B981] hover:text-white transition-all inline-flex items-center gap-1.5"
          >
            <span>Explore Partner Offers</span>
            <span>↗</span>
          </a>
        </div>

        <div
          id={ADSTERRA.nativeContainerId}
          className="min-h-[120px] w-full overflow-hidden rounded-2xl"
        />
        <Script
          id="adsterra-native-banner"
          src={ADSTERRA.nativeBannerSrc}
          data-cfasync="false"
          strategy="afterInteractive"
        />
      </div>
    </section>
  );
});

export default AdsterraNativeBanner;
