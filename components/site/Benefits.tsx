"use client";

import { useEffect, useState } from "react";
import GlyphPortal from "@/components/ui/glyph-portal";
import { Compass, Settings, Activity, Network, Globe, Headset, Layers, Target } from "lucide-react";
import { useTranslation } from "react-i18next";

const settings = { word: "BENEFITS", scrollLength: 2.4, interactive: true, annotations: false };

export default function Benefits(props: Partial<typeof settings>) {
  const { i18n } = useTranslation();
  // This section intentionally stays in English for every selected language.
  const t = i18n.getFixedT('en');
  const s = { ...settings, ...props };
  const face = "var(--font-sans, Inter, Arial, sans-serif)";
  const featureIcons = [Compass, Settings, Activity, Network, Globe, Headset, Layers, Target];
  
  return (
    <div lang="en" dir="ltr" translate="no" data-no-translate="true"
      data-demo-scroll data-slipstream-demo tabIndex={0} role="region" aria-label="Benefits. Scroll to step inside." id="benefits"
      style={{ width: "100%", background: "#0a0b0d", containerType: "inline-size", fontFamily: face }}>
      <style>{`
        [data-slipstream-demo]{--gp-field:#E7651A !important;}
        [data-slipstream-demo] [data-gp-caption],[data-slipstream-demo] [data-gp-hint],[data-slipstream-demo] [data-gp-enter]{display:none;}
        [data-slipstream-demo] [data-gp-touch-picker]{top:auto;bottom:18px;left:50%;}
        [data-slipstream-demo] [data-gp-select]{border-color:transparent;border-radius:8px;font-size:12px;color:#626964;}
        [data-sublime-header]{position:absolute;inset:clamp(24px,4.5cqw,48px) clamp(24px,5cqw,64px) auto;display:flex;align-items:center;justify-content:space-between;gap:20px;}
        [data-sublime-logo]{font-size:19px;font-weight:600;letter-spacing:-.065em;color:#0a0b0d;}
        [data-sublime-category]{font-size:12px;line-height:1.5;color:#4a4a4a;}
        [data-sublime-eyebrow]{position:absolute;inset:auto 24px calc(100% - var(--gp-word-top,35%) + 32px);margin:0;text-align:center;font-size:13px;font-weight:400;line-height:1.5;letter-spacing:.005em;color:#4a4a4a;}
        [data-sublime-support]{position:absolute;inset:calc(var(--gp-word-bottom,50%) + 32px) 24px auto;margin:0;text-align:center;font-size:16px;font-weight:400;line-height:1.5;color:#333333;}
        [data-sublime-scroll]{position:absolute;inset:auto 24px 7%;text-align:center;color:#666666;font-size:11px;letter-spacing:.01em;}
        @media(any-pointer:coarse){[data-sublime-scroll]{bottom:13%;}}
        @media(max-width:640px){[data-slipstream-copy] h2{font-size:1.35rem !important;line-height:1.44 !important;text-align:justify !important;text-justify:auto !important;text-align-last:left !important;hyphens:auto !important;-webkit-hyphens:auto !important;word-spacing:normal !important;}}
        @container(max-width:450px){[data-sublime-category]{max-width:12ch;text-align:right;}[data-sublime-eyebrow]{font-size:12px;}[data-sublime-support]{font-size:14px;}[data-slipstream-demo] [data-gp-caption]{top:calc(var(--gp-word-bottom,50%) + 76px);}[data-slipstream-copy] h2{font-size:1.35rem;line-height:1.44;text-align:justify;text-justify:auto;text-align-last:left;hyphens:auto;-webkit-hyphens:auto;}}
        @container(max-height:479px){[data-sublime-header]{top:18px;}[data-sublime-support]{top:calc(var(--gp-word-bottom,50%) + 16px);}[data-slipstream-demo] [data-gp-caption]{top:calc(var(--gp-word-bottom,50%) + 60px);}[data-sublime-scroll]{display:none;}}
        [data-slipstream-demo] [data-gp-content]{padding:5.5rem clamp(1.25rem,5cqw,5rem) 6.5rem;font-family:inherit;}
        [data-slipstream-demo] section,[data-slipstream-demo] [data-gp-caption]{font-family:inherit;}
        [data-slipstream-copy]{display:flex;width:min(100%,80rem);margin:auto;flex-direction:column;align-items:flex-start;gap:clamp(2rem,5svh,3.5rem);}
        [data-slipstream-copy] h2{width:100%;max-width:100%;margin:0;color:inherit;font-size:clamp(1.35rem,1.15rem + 1cqw,2.15rem);font-weight:400;line-height:1.45;letter-spacing:-0.01em;text-align:justify;text-justify:auto;text-align-last:left;hyphens:auto;-webkit-hyphens:auto;text-wrap:pretty;}
        [data-slipstream-features]{display:grid;width:100%;grid-template-columns:1fr;gap:1.75rem;}
        [data-slipstream-feature]{border-top:1px solid rgba(251,251,250,.22);padding-top:1.1rem;}
        [data-slipstream-feature] h3{margin:0;color:inherit;font-size:1.125rem;font-weight:600;line-height:1.3;letter-spacing:0;display:flex;flex-direction:column;gap:12px;}
        [data-slipstream-feature] h3 svg{color:#ffffff;}
        [data-slipstream-feature] p{margin:.75rem 0 0;color:rgba(251,251,250,.75);font-size:.9375rem;line-height:1.55;}
        [data-slipstream-no]{display:none;}
        @container(min-width:768px){[data-slipstream-features]{grid-template-columns:repeat(2,minmax(0,1fr));gap:3.5rem;}}
        @container(min-width:1024px){[data-slipstream-features]{grid-template-columns:repeat(4,minmax(0,1fr));gap:3.5rem;}}
      `}</style>
      <GlyphPortal
        word="BENEFITS"
        noTranslateWord
        fontFamily={face}
        fontWeight={700}
        style={{ fontFamily: face }}
        scrollLength={s.scrollLength}
        interactive={s.interactive}
        annotations={s.annotations}
        enterLabel={t('home.benefits.enterLabel')}
        background={
          <div
            data-gp-default-field
            style={{
              position: "absolute",
              inset: 0,
              transform: "scale(var(--gp-field-scale,1))",
              background:
                "radial-gradient(circle at 18% 12%, rgba(255,145,77,0.85), transparent 36%), radial-gradient(circle at 82% 20%, rgba(251,251,250,0.15), transparent 28%), radial-gradient(circle at 48% 78%, rgba(184,71,8,0.7), transparent 44%), linear-gradient(135deg, #E7651A 0%, #d45511 48%, #9e3906 100%)",
            }}
          />
        }
        front={
          <>
            <div data-sublime-header><span data-sublime-logo>vest</span><span data-sublime-category>{t('home.benefits.category')}</span></div>
            <p data-sublime-eyebrow>{t('home.benefits.eyebrow')}</p>
            <p data-sublime-support>{t('home.benefits.support')}</p>
            <span data-sublime-scroll>{t('home.benefits.scroll')}</span>
          </>
        }
      >
          <div data-slipstream-copy>
            <h2
              lang="en"
              className="font-normal text-justify text-[1.35rem] sm:text-[1.65rem] md:text-[2.15rem] leading-[1.44] sm:leading-[1.45]"
              style={{
                textAlign: 'justify',
                textJustify: 'auto',
                textAlignLast: 'left',
                hyphens: 'auto',
                WebkitHyphens: 'auto',
                textWrap: 'pretty',
                letterSpacing: '-0.01em',
              }}
            >
              {t('home.benefits.headline')}
            </h2>
            <div data-slipstream-features>
              {featureIcons.map((IconComp, idx) => (
                <div key={idx} data-slipstream-feature>
                  <h3><IconComp className="w-6 h-6" /> {t(`home.benefits.features.${idx}.title`)}</h3>
                  <p>{t(`home.benefits.features.${idx}.description`)}</p>
                </div>
              ))}
            </div>
          </div>
      </GlyphPortal>
    </div>
  );
}
