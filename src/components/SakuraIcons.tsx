import React from 'react';

export function SakuraEmblem({
  className = 'w-6 h-6',
  strokeColor = '#C2185B',
  petalFill = '#FFB7C5',
}: {
  className?: string;
  strokeColor?: string;
  petalFill?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(24 24)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 -4 C-6 -8 -7 -16 -2 -19 L0 -16 L2 -19 C7 -16 6 -8 0 -4Z"
            transform={`rotate(${deg})`}
            fill={petalFill}
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
        <circle cx="0" cy="0" r="3.2" fill={strokeColor} />
        <circle cx="-1" cy="-1" r="0.8" fill="#FFFDF9" />
      </g>
    </svg>
  );
}

export function SakuraBranchDecoration({
  className = '',
  flipped = false,
}: {
  className?: string;
  flipped?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      className={`${flipped ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M-10 24 C65 36 130 58 195 72 C238 81 278 96 308 118"
        stroke="#8C636F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M110 49 C132 30 162 20 198 18"
        stroke="#8C636F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M196 72 C214 54 242 44 270 42"
        stroke="#8C636F"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M72 38 C86 58 102 74 128 84"
        stroke="#8C636F"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {[
        { cx: 52, cy: 34, s: 0.72 },
        { cx: 118, cy: 46, s: 0.92 },
        { cx: 174, cy: 22, s: 0.78 },
        { cx: 204, cy: 70, s: 0.85 },
        { cx: 256, cy: 44, s: 0.7 },
        { cx: 288, cy: 100, s: 0.65 },
        { cx: 126, cy: 82, s: 0.68 },
      ].map((blossom, idx) => (
        <g
          key={idx}
          transform={`translate(${blossom.cx} ${blossom.cy}) scale(${blossom.s})`}
        >
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-10"
              rx="6.2"
              ry="9.5"
              transform={`rotate(${deg})`}
              fill={idx % 2 === 0 ? '#FFD0DC' : '#FFB7C5'}
              fillOpacity="0.9"
            />
          ))}
          <circle cx="0" cy="0" r="3.4" fill="#C2185B" fillOpacity="0.72" />
        </g>
      ))}
      <circle cx="298" cy="112" r="4.5" fill="#FFB7C5" />
      <circle cx="198" cy="18" r="4" fill="#FFD0DC" />
      <circle cx="270" cy="42" r="3.8" fill="#FFD0DC" />
    </svg>
  );
}

export function SakuraWreath({ className = '' }: { className?: string }) {
  const nodes = [
    { angle: -135, scale: 1.05 },
    { angle: -112, scale: 0.8 },
    { angle: -88, scale: 0.95 },
    { angle: -65, scale: 0.72 },
    { angle: -25, scale: 0.68 },
    { angle: 12, scale: 0.74 },
    { angle: 42, scale: 0.92 },
    { angle: 66, scale: 1.06 },
    { angle: 92, scale: 0.78 },
    { angle: 128, scale: 0.72 },
  ];

  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="210"
        cy="210"
        r="184"
        stroke="#FFB7C5"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        strokeOpacity="0.75"
      />
      <circle
        cx="210"
        cy="210"
        r="174"
        stroke="#C2185B"
        strokeWidth="1"
        strokeOpacity="0.18"
      />
      {nodes.map((node, index) => {
        const rad = (node.angle * Math.PI) / 180;
        const x = 210 + Math.cos(rad) * 184;
        const y = 210 + Math.sin(rad) * 184;
        return (
          <g
            key={index}
            transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${node.scale})`}
          >
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M0 -3 C-6 -7 -6.5 -14 -2 -16.5 L0 -14 L2 -16.5 C6.5 -14 6 -7 0 -3Z"
                transform={`rotate(${deg})`}
                fill={index % 2 === 0 ? '#FFB7C5' : '#FFD4DF'}
                stroke="#C2185B"
                strokeOpacity="0.4"
                strokeWidth="0.8"
              />
            ))}
            <circle cx="0" cy="0" r="2.8" fill="#C2185B" fillOpacity="0.75" />
          </g>
        );
      })}
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.5-4.3 4.4v2.3H7.2v3.2h2.7V21h3.6z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.5 11.7a8.4 8.4 0 0 1-12.5 7.3L3.5 20.5l1.6-4.3A8.4 8.4 0 1 1 20.5 11.7z" />
      <path d="M9.4 8.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 3 4.7 4 2.3.9 2.8.7 3.3.6.5-.1 1.6-.7 1.8-1.3.2-.7.2-1.2.1-1.3-.1-.1-.3-.2-.7-.4l-1.7-.8c-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8 1-.2.2-.3.2-.6.1-1.5-.6-2.6-1.5-3.4-2.8-.1-.2 0-.4.2-.6l.4-.5c.1-.2.2-.3.1-.6l-.8-1.8z" />
    </svg>
  );
}
