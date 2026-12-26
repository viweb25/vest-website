import { DEFAULT_LANGUAGE, SupportedLanguage } from './geoLanguage';

type PhraseDictionary = Record<string, string>;

interface LookupTables {
  exact: Map<string, string>;
  lower: Map<string, string>;
}

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'IFRAME',
  'OBJECT',
  'EMBED',
  'CODE',
  'PRE',
  'KBD',
  'SAMP',
  'TEXTAREA',
]);

const TRANSLATABLE_ATTRS = ['placeholder', 'aria-label', 'title'] as const;
const COMPOUND_DELIMITERS = [' · ', ' • ', ' — ', ' – ', ' | ', ' / ', ': '] as const;
const DYNAMIC_PREFIXES = [
  'Consult on',
  'Back to',
  'Explore',
  'View all',
  'Made by',
  'Share sensor types, channel counts, sampling rate, interfaces (USB/Ethernet/CAN), or software integration goals for',
] as const;

const lookupCache: Partial<Record<SupportedLanguage, Promise<LookupTables | null>>> = {};

// Stores the original English text for every DOM Text node or attribute edited.
const originalTextMap = new WeakMap<Text, string>();
const lastAppliedTextMap = new WeakMap<Text, string>();
const trackedTextNodes = new Set<Text>();

const originalAttrMap = new WeakMap<Element, Map<string, string>>();
const lastAppliedAttrMap = new WeakMap<Element, Map<string, string>>();
const trackedElements = new Set<Element>();

let originalDocTitle: string | null = null;
let lastAppliedDocTitle: string | null = null;

function normalizeWhitespace(value: string): string {
  return value
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isSkippableString(trimmed: string): boolean {
  if (!trimmed || trimmed.length < 2) return true;
  if (!/[A-Za-z]{2,}/.test(trimmed)) return true;
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return true;
  if (/^\S+@\S+\.\S+$/.test(trimmed)) return true;
  if (/^\+?[\d\s().-]+$/.test(trimmed)) return true;
  return false;
}

const NON_ENGLISH_SCRIPT_REGEX = /[\u0B80-\u0BFF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0600-\u06FF]/;

function isLikelyNonEnglish(value: string): boolean {
  return NON_ENGLISH_SCRIPT_REGEX.test(value);
}

function recordMissingPhrase(lang: SupportedLanguage, phrase: string): void {
  if (typeof window === 'undefined' || !phrase || phrase.length > 220) return;
  const win = window as unknown as {
    __VEST_MISSING_PHRASES__?: Record<string, string[]>;
  };
  win.__VEST_MISSING_PHRASES__ = win.__VEST_MISSING_PHRASES__ || {};
  const list = (win.__VEST_MISSING_PHRASES__[lang] ||= []);
  if (list.length < 500 && !list.includes(phrase)) {
    list.push(phrase);
  }
}

async function loadPhrasebook(lang: SupportedLanguage): Promise<LookupTables | null> {
  if (lang === DEFAULT_LANGUAGE) return null;

  if (!lookupCache[lang]) {
    lookupCache[lang] = (async () => {
      try {
        let dict: PhraseDictionary = {};
        if (lang === 'ta') {
          dict = (await import('./phrasebooks/ta.json')).default as PhraseDictionary;
        } else if (lang === 'es') {
          dict = (await import('./phrasebooks/es.json')).default as PhraseDictionary;
        } else if (lang === 'ar') {
          dict = (await import('./phrasebooks/ar.json')).default as PhraseDictionary;
        } else if (lang === 'fr') {
          dict = (await import('./phrasebooks/fr.json')).default as PhraseDictionary;
        } else if (lang === 'de') {
          dict = (await import('./phrasebooks/de.json')).default as PhraseDictionary;
        } else if (lang === 'zh') {
          dict = (await import('./phrasebooks/zh.json')).default as PhraseDictionary;
        } else if (lang === 'ja') {
          dict = (await import('./phrasebooks/ja.json')).default as PhraseDictionary;
        } else if (lang === 'ko') {
          dict = (await import('./phrasebooks/ko.json')).default as PhraseDictionary;
        } else if (lang === 'nl') {
          dict = (await import('./phrasebooks/nl.json')).default as PhraseDictionary;
        } else if (lang === 'pt') {
          dict = (await import('./phrasebooks/pt.json')).default as PhraseDictionary;
        } else if (lang === 'it') {
          dict = (await import('./phrasebooks/it.json')).default as PhraseDictionary;
        }

        const exact = new Map<string, string>();
        const lower = new Map<string, string>();

        for (const [src, dst] of Object.entries(dict)) {
          if (!src || !dst || src === dst) continue;
          const normSrc = normalizeWhitespace(src);
          if (!normSrc) continue;
          exact.set(normSrc, dst);
          const lowerKey = normSrc.toLowerCase();
          if (!lower.has(lowerKey)) {
            lower.set(lowerKey, dst);
          }
          if (normSrc.endsWith('.') && normSrc.length > 2) {
            const noDotSrc = normSrc.slice(0, -1).trim();
            const noDotDst = dst.replace(/[.。]+$/, '').trim();
            if (noDotSrc && noDotDst && !lower.has(noDotSrc.toLowerCase())) {
              lower.set(noDotSrc.toLowerCase(), noDotDst);
            }
          }
        }

        return { exact, lower };
      } catch {
        return null;
      }
    })();
  }

  return lookupCache[lang] ?? null;
}

function rawDirectLookup(tables: LookupTables, candidate: string): string | null {
  const exact = tables.exact.get(candidate);
  if (exact) return exact;

  const lower = tables.lower.get(candidate.toLowerCase());
  if (lower) return lower;

  return null;
}

function directLookup(tables: LookupTables, norm: string): string | null {
  if (!norm || norm.length < 2) return null;

  const direct = rawDirectLookup(tables, norm);
  if (direct) return direct;

  // Fallback when copy uses "VEST Innovations" while phrasebook entry has "VEST Innovation" (or vice versa)
  if (/\bVEST\s+Innovations?\b/i.test(norm)) {
    const hasPlural = /\bVEST\s+Innovations\b/i.test(norm);
    const swapped = hasPlural
      ? norm.replace(/\bVEST\s+Innovations\b/gi, 'VEST Innovation')
      : norm.replace(/\bVEST\s+Innovation\b/gi, 'VEST Innovations');
    const swappedHit = rawDirectLookup(tables, swapped);
    if (swappedHit) {
      return hasPlural
        ? swappedHit.replace(/\bVEST\s+Innovation(?!s)\b/g, 'VEST Innovations')
        : swappedHit;
    }
  }

  const punctMatch = norm.match(/^(.+?)([:!?.,…]+)$/);
  if (punctMatch) {
    const [, body, punct] = punctMatch;
    const trimmedBody = body.trim();
    const translatedBody = directLookup(tables, trimmedBody);
    if (translatedBody) {
      return `${translatedBody}${punct}`;
    }
  }

  return null;
}

function lookupTranslation(tables: LookupTables, rawText: string, depth = 0): string | null {
  const norm = normalizeWhitespace(rawText);
  if (!norm || norm.length < 2) return null;

  const hit = directLookup(tables, norm);
  if (hit) return hit;

  if (depth >= 2) return null;

  // Check copyright line pattern: "© 2026 VEST Innovations. All Rights Reserved."
  const copyrightMatch = norm.match(/^(©\s*\d{4}\s+VEST\s+Innovations?\.?\s*)(.+)$/i);
  if (copyrightMatch) {
    const tailTranslated = directLookup(tables, copyrightMatch[2].trim());
    if (tailTranslated) {
      return `${copyrightMatch[1]}${tailTranslated}`;
    }
  }

  // Check Phase / Step numbered prefixes (e.g. "PHASE 01: ARCHITECTURE", "01 · Hardware")
  const phaseMatch = norm.match(/^(Phase|Step)\s+([0-9]+)\s*([:—–·-])\s*(.+)$/i);
  if (phaseMatch) {
    const [, label, num, sep, rest] = phaseMatch;
    const tLabel = directLookup(tables, label) ?? label;
    const tRest = lookupTranslation(tables, rest, depth + 1) ?? rest;
    if (tLabel !== label || tRest !== rest) {
      return `${tLabel} ${num}${sep === ':' ? ': ' : ` ${sep} `}${tRest}`;
    }
  }

  // Check standalone "Step N" or "Step N of M"
  const stepCountMatch = norm.match(/^Step\s+(\d+)(?:\s+of\s+(\d+))?$/i);
  if (stepCountMatch) {
    const [, current, total] = stepCountMatch;
    const tStep = directLookup(tables, 'Step') ?? 'Step';
    if (total) {
      const tOf = directLookup(tables, 'of') ?? '/';
      return `${tStep} ${current} ${tOf} ${total}`;
    }
    return `${tStep} ${current}`;
  }

  // Check known dynamic prefixes (e.g. "Consult on Aerospace & Defense")
  for (const prefix of DYNAMIC_PREFIXES) {
    if (norm.toLowerCase().startsWith(`${prefix.toLowerCase()} `)) {
      const rest = norm.slice(prefix.length + 1).trim();
      const tPrefix = directLookup(tables, prefix);
      if (tPrefix && rest) {
        const tRest = lookupTranslation(tables, rest, depth + 1) ?? rest;
        return `${tPrefix} ${tRest}`;
      }
    }
  }

  // Check parenthetical split: "Outer Text (Inner Text)"
  const parenMatch = norm.match(/^(.+?)\s*\(([^()]+)\)\s*([:!?.,]*)$/);
  if (parenMatch) {
    const [, outer, inner, trailingPunct] = parenMatch;
    const tOuter = lookupTranslation(tables, outer, depth + 1);
    const tInner = lookupTranslation(tables, inner, depth + 1);
    if (tOuter || tInner) {
      return `${tOuter ?? outer} (${tInner ?? inner})${trailingPunct}`;
    }
  }

  // Check compound delimiters (" · ", " • ", " — ", " – ", " | ", " / ", ": ")
  for (const delim of COMPOUND_DELIMITERS) {
    if (!norm.includes(delim)) continue;
    const parts = norm.split(delim);
    if (parts.length < 2 || parts.length > 6) continue;
    let changed = false;
    const translatedParts = parts.map((part) => {
      const p = part.trim();
      if (!p || !/[A-Za-z]{2,}/.test(p)) return p;
      const tr = lookupTranslation(tables, p, depth + 1);
      if (tr) {
        changed = true;
        return tr;
      }
      return p;
    });
    if (changed) {
      return translatedParts.join(delim);
    }
  }

  return null;
}

/**
 * Translates a single English phrase using the active language's phrasebook.
 * Useful for per-letter animated React components that cannot be translated via DOM text nodes.
 */
export async function translatePhrase(
  lang: SupportedLanguage,
  rawText: string
): Promise<string> {
  if (lang === DEFAULT_LANGUAGE || !rawText) {
    return rawText;
  }
  const tables = await loadPhrasebook(lang);
  if (!tables) {
    return rawText;
  }
  return lookupTranslation(tables, rawText) ?? rawText;
}

function preserveWhitespace(rawOriginal: string, translatedCore: string): string {
  const leading = rawOriginal.match(/^\s*/)?.[0] ?? '';
  const trailing = rawOriginal.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translatedCore}${trailing}`;
}

function isElementExcluded(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.hasAttribute('data-no-translate') || cur.getAttribute('translate') === 'no') {
      return true;
    }
    if ((cur as HTMLElement).isContentEditable) return true;
    cur = cur.parentElement;
  }
  return false;
}

function getOrUpdateOriginalText(node: Text, activeLang: SupportedLanguage): string | null {
  const current = node.nodeValue ?? '';
  const prevOrig = originalTextMap.get(node);
  const lastApplied = lastAppliedTextMap.get(node);

  // If React rendered non-English text directly (via useTranslation / translatePhrase),
  // stop tracking this node in DomTranslatorController so it stays strictly React-managed.
  if (current !== lastApplied && current !== prevOrig && isLikelyNonEnglish(current)) {
    originalTextMap.delete(node);
    lastAppliedTextMap.delete(node);
    trackedTextNodes.delete(node);
    return null;
  }

  // If a node had no prior English source and activeLang is already non-English, avoid capturing
  // already-translated React text if empty or identical to non-English content.
  if (prevOrig === undefined) {
    if (activeLang !== DEFAULT_LANGUAGE && isLikelyNonEnglish(current)) {
      return null;
    }
    originalTextMap.set(node, current);
    trackedTextNodes.add(node);
    return current;
  }

  // React re-rendered fresh English text different from both original and our last write
  if (current !== prevOrig && current !== lastApplied) {
    originalTextMap.set(node, current);
    lastAppliedTextMap.delete(node);
    trackedTextNodes.add(node);
    return current;
  }

  return prevOrig;
}

function getOrUpdateOriginalAttr(
  el: Element,
  attr: string,
  activeLang: SupportedLanguage
): string | null {
  const current = el.getAttribute(attr);
  if (current === null) return null;

  let origAttrs = originalAttrMap.get(el);
  let lastAttrs = lastAppliedAttrMap.get(el);
  if (!origAttrs) {
    origAttrs = new Map();
    originalAttrMap.set(el, origAttrs);
  }
  if (!lastAttrs) {
    lastAttrs = new Map();
    lastAppliedAttrMap.set(el, lastAttrs);
  }

  const prevOrig = origAttrs.get(attr);
  const lastVal = lastAttrs.get(attr);

  if (current !== lastVal && current !== prevOrig && isLikelyNonEnglish(current)) {
    origAttrs.delete(attr);
    lastAttrs.delete(attr);
    return null;
  }

  if (prevOrig === undefined) {
    if (activeLang !== DEFAULT_LANGUAGE && isLikelyNonEnglish(current)) {
      return null;
    }
    origAttrs.set(attr, current);
    trackedElements.add(el);
    return current;
  }

  if (current !== prevOrig && current !== lastVal) {
    origAttrs.set(attr, current);
    lastAttrs.delete(attr);
    trackedElements.add(el);
    return current;
  }

  return prevOrig;
}

function restoreEnglish(): void {
  trackedTextNodes.forEach((node) => {
    if (!node.isConnected) {
      trackedTextNodes.delete(node);
      originalTextMap.delete(node);
      lastAppliedTextMap.delete(node);
      return;
    }
    const orig = originalTextMap.get(node);
    const lastApplied = lastAppliedTextMap.get(node);
    if (
      orig !== undefined &&
      lastApplied !== undefined &&
      node.nodeValue === lastApplied &&
      node.nodeValue !== orig
    ) {
      node.nodeValue = orig;
    }
    lastAppliedTextMap.delete(node);
    if (lastApplied === undefined) {
      originalTextMap.delete(node);
      trackedTextNodes.delete(node);
    }
  });

  trackedElements.forEach((el) => {
    if (!el.isConnected) {
      trackedElements.delete(el);
      originalAttrMap.delete(el);
      lastAppliedAttrMap.delete(el);
      return;
    }
    const origAttrs = originalAttrMap.get(el);
    const lastAttrs = lastAppliedAttrMap.get(el);
    if (!origAttrs || !lastAttrs) return;
    origAttrs.forEach((origVal, attr) => {
      const lastVal = lastAttrs.get(attr);
      if (
        lastVal !== undefined &&
        el.getAttribute(attr) === lastVal &&
        el.getAttribute(attr) !== origVal
      ) {
        el.setAttribute(attr, origVal);
      }
      lastAttrs.delete(attr);
    });
  });

  if (
    typeof document !== 'undefined' &&
    originalDocTitle &&
    lastAppliedDocTitle &&
    document.title === lastAppliedDocTitle &&
    document.title !== originalDocTitle
  ) {
    document.title = originalDocTitle;
  }
  lastAppliedDocTitle = null;
}

export class DomTranslatorController {
  private observer: MutationObserver | null = null;
  private isApplying = false;
  private debounceTimer: number | null = null;
  private currentLang: SupportedLanguage = DEFAULT_LANGUAGE;
  private applySeq = 0;

  public start(): void {
    if (typeof document === 'undefined' || this.observer) return;

    this.observer = new MutationObserver(() => {
      if (this.isApplying) return;
      if (this.currentLang === DEFAULT_LANGUAGE) return;
      this.scheduleApply();
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  public stop(): void {
    if (this.debounceTimer !== null) {
      window.clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    this.observer?.disconnect();
    this.observer = null;
  }

  public async setLanguage(lang: SupportedLanguage): Promise<void> {
    this.currentLang = lang;
    await this.applyNow();
  }

  public scheduleApply(): void {
    if (typeof window === 'undefined') return;
    if (this.debounceTimer !== null) {
      window.clearTimeout(this.debounceTimer);
    }
    this.debounceTimer = window.setTimeout(() => {
      this.debounceTimer = null;
      void this.applyNow();
    }, 45);
  }

  public async applyNow(): Promise<void> {
    if (typeof document === 'undefined') return;
    const seq = ++this.applySeq;
    const lang = this.currentLang;

    if (lang === DEFAULT_LANGUAGE) {
      this.isApplying = true;
      try {
        restoreEnglish();
        this.observer?.takeRecords();
      } finally {
        this.isApplying = false;
      }
      return;
    }

    const tables = await loadPhrasebook(lang);
    if (!tables || seq !== this.applySeq || this.currentLang !== lang) return;

    this.isApplying = true;
    try {
      // Translate document.title
      if (
        document.title &&
        (originalDocTitle === null ||
          (document.title !== originalDocTitle &&
            document.title !== lastAppliedDocTitle &&
            !isLikelyNonEnglish(document.title)))
      ) {
        originalDocTitle = document.title;
      }
      if (originalDocTitle) {
        const translatedTitle = lookupTranslation(tables, originalDocTitle);
        if (translatedTitle && document.title !== translatedTitle) {
          document.title = translatedTitle;
          lastAppliedDocTitle = translatedTitle;
        } else if (!translatedTitle && lastAppliedDocTitle && document.title === lastAppliedDocTitle) {
          document.title = originalDocTitle;
          lastAppliedDocTitle = null;
        }
      }

      // Walk Text nodes
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let current = walker.nextNode();
      while (current) {
        const textNode = current as Text;
        current = walker.nextNode();

        if (isElementExcluded(textNode.parentElement)) continue;

        const orig = getOrUpdateOriginalText(textNode, lang);
        if (orig === null) continue;
        const trimmed = normalizeWhitespace(orig);
        if (isSkippableString(trimmed)) continue;

        const translated = lookupTranslation(tables, trimmed);
        if (translated) {
          const nextValue = preserveWhitespace(orig, translated);
          if (textNode.nodeValue !== nextValue) {
            textNode.nodeValue = nextValue;
            lastAppliedTextMap.set(textNode, nextValue);
          }
        } else {
          // Ensure switching from another non-English language never leaves stale text
          if (lastAppliedTextMap.has(textNode) && textNode.nodeValue !== orig) {
            textNode.nodeValue = orig;
            lastAppliedTextMap.delete(textNode);
          } else if (!lastAppliedTextMap.has(textNode)) {
            originalTextMap.delete(textNode);
            trackedTextNodes.delete(textNode);
          }
          recordMissingPhrase(lang, trimmed);
        }
      }

      // Translate placeholder, aria-label, title attributes (+ OPTGROUP label)
      const selector = `${TRANSLATABLE_ATTRS.map((a) => `[${a}]`).join(',')},optgroup[label]`;
      const attrElements = document.body.querySelectorAll(selector);
      attrElements.forEach((el) => {
        if (isElementExcluded(el)) return;
        const attrs =
          el.tagName === 'OPTGROUP'
            ? ([...TRANSLATABLE_ATTRS, 'label'] as const)
            : TRANSLATABLE_ATTRS;
        for (const attr of attrs) {
          const origVal = getOrUpdateOriginalAttr(el, attr, lang);
          if (!origVal) continue;
          const trimmed = normalizeWhitespace(origVal);
          if (!trimmed || !/[A-Za-z]{2,}/.test(trimmed)) continue;
          const translated = lookupTranslation(tables, trimmed);
          if (translated && el.getAttribute(attr) !== translated) {
            el.setAttribute(attr, translated);
            lastAppliedAttrMap.get(el)?.set(attr, translated);
          } else if (!translated && lastAppliedAttrMap.get(el)?.has(attr) && el.getAttribute(attr) !== origVal) {
            el.setAttribute(attr, origVal);
            lastAppliedAttrMap.get(el)?.delete(attr);
          }
        }
      });

      this.observer?.takeRecords();
    } finally {
      this.isApplying = false;
    }
  }
}
