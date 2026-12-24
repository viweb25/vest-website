'use client';

import React, { useState, useEffect } from 'react';

export default function LogoSplash() {
  const [show, setShow] = useState<boolean>(true);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  useEffect(() => {
    // Check if the user has already seen the splash in this session
    try {
      const alreadyShown = sessionStorage.getItem('vest_splash_shown');
      if (alreadyShown) {
        document.documentElement.dataset.vestSplash = 'done';
        document.body.style.overflow = '';
        setShow(false);
        return;
      }

      document.documentElement.dataset.vestSplash = 'active';
      setShow(true);
      document.body.style.overflow = 'hidden';

      // Fade out starts at 3.4 seconds (after tile, polygons, shine, text rise, glow finish)
      const exitTimer = setTimeout(() => {
        try {
          sessionStorage.setItem('vest_splash_shown', 'true');
        } catch {
          // ignore storage errors
        }
        setIsExiting(true);
      }, 3400);

      // Unmount completely at 4.1 seconds and restore scrolling
      const closeTimer = setTimeout(() => {
        document.documentElement.dataset.vestSplash = 'done';
        document.body.style.overflow = '';
        setShow(false);
      }, 4100);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(closeTimer);
        document.body.style.overflow = '';
      };
    } catch {
      // In case sessionStorage is restricted
      document.documentElement.dataset.vestSplash = 'done';
      document.body.style.overflow = '';
      setShow(false);
    }
  }, []);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('vest_splash_shown', 'true');
    } catch {
      // ignore storage errors
    }
    setIsExiting(true);
    setTimeout(() => {
      document.documentElement.dataset.vestSplash = 'done';
      document.body.style.overflow = '';
      setShow(false);
    }, 300);
  };

  if (!show) return null;

  return (
    <div
      onClick={handleSkip}
      className={`vest-splash-root fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-[#f4f1ec] cursor-pointer select-none transition-opacity duration-700 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="VEST Welcome Screen"
    >
      {/* WRAPPER & SVG (Exact classes bound to pre-compiled global CSS) */}
      <div className="logo-splash-wrap logo-splash-play">
        <div className="logo-splash-stage">
          <svg
            viewBox="0 0 500 500"
            role="img"
            aria-label="Animated V logo"
            className="w-full h-full overflow-visible block"
          >
            <defs>
              <clipPath id="tileClip">
                <rect x="66" y="94" width="384" height="350" rx="26" />
              </clipPath>
              <linearGradient id="sheen" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <filter id="blur">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <g className="logo-splash-logo">
              <rect
                className="logo-splash-shadow"
                x="58"
                y="94"
                width="400"
                height="378"
                rx="42"
                fill="#000"
                filter="url(#blur)"
                opacity=".22"
              />
              <g className="logo-splash-tile">
                <rect
                  x="48"
                  y="76"
                  width="420"
                  height="386"
                  rx="40"
                  fill="#FFFFFF"
                  stroke="#F56600"
                  strokeWidth="11"
                />
                <rect
                  x="66"
                  y="94"
                  width="384"
                  height="350"
                  rx="26"
                  fill="#F56600"
                />
              </g>
              <polygon
                className="logo-splash-left"
                points="92,134 176,134 251,334 224,400 184,400"
                fill="#032357"
              />
              <polygon
                className="logo-splash-right"
                points="402,24 440,24 271,400 233,400"
                fill="#032357"
              />
              <g clipPath="url(#tileClip)">
                <rect
                  className="logo-splash-shine"
                  x="66"
                  y="40"
                  width="90"
                  height="420"
                  fill="url(#sheen)"
                  transform="skewX(-20)"
                  style={{ transformBox: 'fill-box' }}
                />
              </g>
            </g>
          </svg>
        </div>
        <div className="logo-splash-brand">
          <div className="logo-splash-company">
            <span>VEST INNOVATIONS</span>
          </div>
          <p className="logo-splash-powered">
            <span className="logo-splash-pb">Powered by</span>{' '}
            <span className="logo-splash-vi">VI WebSync</span>
          </p>
        </div>
      </div>
    </div>
  );
}
