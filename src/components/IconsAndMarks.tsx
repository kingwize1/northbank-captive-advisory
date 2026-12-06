import React from 'react';
import { IndustryProfile } from '../data/captiveContent';

export function NorthbankBrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="7.5"
        stroke="#EFC070"
        strokeOpacity="0.85"
        strokeWidth="1.25"
      />
      {/* Bridge arch & pillars echoing the Northbank architectural emblem */}
      <path
        d="M7.5 21.5H24.5"
        stroke="#EFC070"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M9 21.5C9 15.8 12.1 12 16 12C19.9 12 23 15.8 23 21.5"
        stroke="#EFC070"
        strokeWidth="1.35"
      />
      <path
        d="M13 21.5V14.2M16 21.5V12.2M19 21.5V14.2"
        stroke="#EFC070"
        strokeOpacity="0.7"
        strokeWidth="1.15"
      />
    </svg>
  );
}

export function IndustrySvgMark({ type }: { type: IndustryProfile['iconType'] }) {
  switch (type) {
    case 'construction':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <path d="M4 22L12 6L20 22" stroke="#F4F3EE" strokeWidth="1.3" />
          <path d="M8 16H16" stroke="#F4F3EE" strokeWidth="1.2" />
          <path d="M18 18C20.5 13 24 13 26.5 18C29 23 32 19 34 15" stroke="#EFC070" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <circle cx="13" cy="14" r="6.5" stroke="#F4F3EE" strokeWidth="1.3" />
          <circle cx="21" cy="14" r="6.5" stroke="#EFC070" strokeWidth="1.3" />
          <path d="M17 11V17M14 14H20" stroke="#EFC070" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'realestate':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <rect x="6" y="7" width="10" height="16" rx="1.5" stroke="#F4F3EE" strokeWidth="1.3" />
          <rect x="19" y="11" width="11" height="12" rx="1.5" stroke="#EFC070" strokeWidth="1.3" />
          <path d="M10 11H12M10 15H12M23 15H26M23 19H26" stroke="#EFC070" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'manufacturing':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <path d="M6 10H30M6 18H30M12 5V23M20 5V23M26 5V23" stroke="#EFC070" strokeOpacity="0.85" strokeWidth="1.2" />
          <rect x="12" y="10" width="8" height="8" stroke="#F4F3EE" strokeWidth="1.3" />
        </svg>
      );
    case 'logistics':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <path d="M6 11C11 7 16 15 21 11C25 8 28 11 30 10" stroke="#F4F3EE" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M6 17C11 13 16 21 21 17C25 14 28 17 30 16" stroke="#EFC070" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'staffing':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <circle cx="18" cy="14" r="8" stroke="#F4F3EE" strokeWidth="1.3" />
          <path d="M23.5 19.5L28 24" stroke="#EFC070" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="18" cy="14" r="3" stroke="#EFC070" strokeWidth="1.2" />
        </svg>
      );
    case 'saas':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <path d="M18 5L28 11V19L18 24L8 19V11L18 5Z" stroke="#F4F3EE" strokeWidth="1.25" />
          <circle cx="18" cy="14" r="2.2" fill="#EFC070" />
          <path d="M18 5V11.8M28 11L20 14M8 11L16 14" stroke="#EFC070" strokeOpacity="0.7" strokeWidth="1.15" />
        </svg>
      );
    case 'familyoffice':
      return (
        <svg viewBox="0 0 36 28" fill="none" className="w-8 h-7 shrink-0">
          <circle cx="18" cy="14" r="8.5" stroke="#EFC070" strokeWidth="1.25" />
          <path d="M18 5.5V22.5M9.5 14H26.5" stroke="#F4F3EE" strokeOpacity="0.8" strokeWidth="1.15" />
          <ellipse cx="18" cy="14" rx="4.2" ry="8.5" stroke="#EFC070" strokeOpacity="0.75" strokeWidth="1.15" />
        </svg>
      );
  }
}

export function OrbitalMonogram({
  initials,
  arcOffset = 0,
}: {
  initials: string;
  arcOffset?: number;
}) {
  return (
    <div className="relative h-56 w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#17201B] via-[#121915] to-[#0F1512]">
      {/* Subtle warm radial glow behind the ring */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(239, 192, 112, 0.14) 0%, rgba(13, 18, 16, 0) 68%)',
        }}
      />
      <svg
        viewBox="0 0 200 200"
        className="w-44 h-44 animate-gold-arc"
        aria-hidden="true"
      >
        {/* Outer fine hairline circle */}
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="rgba(244, 243, 238, 0.12)"
          strokeWidth="1"
        />
        {/* Inner dotted orbital circle */}
        <circle
          cx="100"
          cy="100"
          r="66"
          fill="none"
          stroke="rgba(244, 243, 238, 0.22)"
          strokeWidth="1"
          strokeDasharray="1.5 6.5"
        />
        {/* Highlight gold arc rotated uniquely per partner */}
        <circle
          cx="100"
          cy="100"
          r="86"
          fill="none"
          stroke="#EFC070"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="128 420"
          transform={`rotate(${arcOffset - 55} 100 100)`}
        />
      </svg>
      <span className="absolute font-serif-editorial italic text-5xl tracking-wide text-[#F4F3EE] select-none">
        {initials}
      </span>
    </div>
  );
}
