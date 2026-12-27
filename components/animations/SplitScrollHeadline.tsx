'use client';

import React, { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { DEFAULT_LANGUAGE, normalizeLanguageCode } from '@/src/i18n/geoLanguage';
import { translatePhrase } from '@/src/i18n/domTranslator';

export interface SplitHeadlineLine {
  text: string;
  direction: 1 | -1;
  delay?: number;
  className?: string;
}

interface SplitScrollLinesProps {
  targetRef: React.RefObject<HTMLElement | null>;
  lines: SplitHeadlineLine[];
  step?: number;
}

export const SPLIT_HERO_CSS = [
  '.split-hero-ch{display:inline-block;animation:split-hero-rise .7s cubic-bezier(.2,.75,.2,1) both}',
  '@keyframes split-hero-rise{from{transform:translateY(42%);filter:blur(8px);opacity:.15}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}',
  '@media (prefers-reduced-motion:reduce){.split-hero-ch{animation:none!important}}',
].join('\n');

function easeSplitProgress(p: number) {
  const t = Math.min(1, Math.max(0, (p - 0.04) / 0.68));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function renderAnimatedLetters(text: string, delay0: number, step = 0.04) {
  let charIndex = 0;
  return text.split(' ').map((word, wordIdx) => {
    const letters = Array.from(word).map((ch, idx) => {
      const delay = delay0 + charIndex * step;
      charIndex += 1;
      return (
        <span
          key={idx}
          className="split-hero-ch"
          style={{ animationDelay: `${delay.toFixed(3)}s` }}
        >
          {ch}
        </span>
      );
    });
    charIndex += 1;
    return (
      <React.Fragment key={wordIdx}>
        {wordIdx > 0 ? ' ' : null}
        <span className="inline-block whitespace-nowrap">{letters}</span>
      </React.Fragment>
    );
  });
}

/**
 * Renders alternating horizontal scroll-split headline lines with a
 * blurred per-letter rise entrance matching the PLC Automation hero.
 */
export function SplitScrollLines({
  targetRef,
  lines,
  step = 0.04,
}: SplitScrollLinesProps) {
  const { i18n } = useTranslation();
  const activeLang = normalizeLanguageCode(i18n.language);
  const [translatedLines, setTranslatedLines] = useState<string[] | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const linesKey = lines.map((line) => line.text).join('\u0000');

  useEffect(() => {
    let cancelled = false;
    if (activeLang === DEFAULT_LANGUAGE) {
      setTranslatedLines(null);
      return;
    }

    const sourceTexts = linesKey ? linesKey.split('\u0000') : [];
    void Promise.all(sourceTexts.map((text) => translatePhrase(activeLang, text))).then(
      (resolved) => {
        if (!cancelled) {
          setTranslatedLines(resolved);
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [activeLang, linesKey]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end start'],
  });

  const rightX = useTransform(scrollYProgress, (p) =>
    shouldReduceMotion ? '0vw' : `${(easeSplitProgress(p) * 36).toFixed(2)}vw`
  );
  const leftX = useTransform(scrollYProgress, (p) =>
    shouldReduceMotion ? '0vw' : `${(-easeSplitProgress(p) * 36).toFixed(2)}vw`
  );
  const headlineOpacity = useTransform(scrollYProgress, (p) => {
    const t = easeSplitProgress(p);
    if (shouldReduceMotion) return 1 - Math.min(1, Math.max(0, p * 1.1));
    return 1 - Math.min(1, Math.max(0, (t - 0.72) / 0.28));
  });

  const fullSrText = lines
    .map((line, idx) =>
      activeLang === DEFAULT_LANGUAGE
        ? line.text
        : translatedLines?.[idx] || line.text
    )
    .join(' ');

  return (
    <>
      <span className="sr-only">{fullSrText}</span>
      {lines.map((line, idx) => {
        const displayText =
          activeLang === DEFAULT_LANGUAGE
            ? line.text
            : translatedLines?.[idx] || line.text;
        return (
          <motion.span
            key={`${activeLang}-${idx}-${line.text}`}
            aria-hidden="true"
            data-no-translate="true"
            style={{
              x: line.direction === 1 ? rightX : leftX,
              opacity: headlineOpacity,
            }}
            className={`block will-change-transform ${line.className ?? ''}`}
          >
            {renderAnimatedLetters(displayText, line.delay ?? idx * 0.2, step)}
          </motion.span>
        );
      })}
    </>
  );
}
