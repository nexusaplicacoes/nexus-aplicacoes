import React from "react";

interface LogoProps {
  showText?: boolean;
  className?: string;
  size?: number; // width and height of the icon
}

export function NexusLogoSymbol({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={{ width: size, height: size, flexShrink: 0 }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ambient subtle blue glow behind the logo for high-end visibility on deep black backgrounds */}
      <circle cx="60" cy="60" r="46" fill="#3B82F6" opacity="0.12" filter="blur(8px)" />

      {/* Outer circular swoosh framing - Top Right */}
      <path
        d="M 54 18 A 42 42 0 0 1 98 60 C 98 72 90 84 82 90"
        stroke="url(#logo-blue-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
      />
      {/* Outer circular swoosh framing - Bottom Left */}
      <path
        d="M 66 102 A 42 42 0 0 1 22 60 C 22 48 30 36 38 30"
        stroke="url(#logo-blue-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Left blue column with dynamic gradient and rounded bevel */}
      <path
        d="M 43 45 C 43 42, 53 41, 53 45 L 53 66 C 53 71, 43 71, 43 66 Z"
        fill="url(#logo-blue-grad)"
      />

      {/* Right blue column with dynamic gradient and rounded bevel */}
      <path
        d="M 67 36 C 67 33, 77 32, 77 36 L 77 57 C 77 62, 67 62, 67 57 Z"
        fill="url(#logo-blue-grad)"
      />

      {/* Thick diagonal crossing bar overlapping the columns */}
      {/* High-visibility polished chrome-to-electric-blue gradient */}
      <path
        d="M 37 32 L 53 32 L 83 72 L 67 72 Z"
        fill="url(#logo-diagonal-grad)"
        stroke="#020617"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <defs>
        {/* Dynamic bright blue gradient matching the glowing neon tech identity */}
        <linearGradient id="logo-blue-grad" x1="22" y1="18" x2="98" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />    {/* Light sky blue */}
          <stop offset="55%" stopColor="#2563EB" />   {/* Royal blue */}
          <stop offset="100%" stopColor="#1D4ED8" />  {/* Deep blue */}
        </linearGradient>

        {/* Dynamic high contrast diagonal gradient - White highlight to cobalt */}
        <linearGradient id="logo-diagonal-grad" x1="37" y1="32" x2="83" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />    {/* Polished light flare */}
          <stop offset="25%" stopColor="#93C5FD" />   {/* Cyan blue */}
          <stop offset="70%" stopColor="#2563EB" />   {/* Royal blue */}
          <stop offset="100%" stopColor="#1E3A8A" />  {/* Deep blue backdrop shadow */}
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Logo({ showText = true, className = "group", size = 40 }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 text-left ${className}`}>
      {/* Symbol Container */}
      <div className="relative flex items-center justify-center transition-transform group-hover:scale-105 active:scale-95 duration-200">
        <NexusLogoSymbol size={size} />
      </div>

      {showText && (
        <div className="flex flex-col select-none">
          <span className="text-lg font-black tracking-tight text-white block leading-none group-hover:text-blue-400 transition-colors uppercase">
            NEXUS
          </span>
          <span className="text-[9px] font-mono tracking-widest text-blue-400 uppercase font-bold mt-0.5">
            APLICAÇÕES
          </span>
        </div>
      )}
    </div>
  );
}
