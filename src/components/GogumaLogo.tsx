type GogumaLogoProps = {
  size?: number
  className?: string
}

export function GogumaLogo({ size = 36, className = '' }: GogumaLogoProps) {
  const width = Math.round((size * 218) / 280)
  return (
    <svg
      width={width}
      height={size}
      viewBox="238 42 218 280"
      className={className}
      role="img"
      aria-label="고구마마켓 로고"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="goguma-body-clip">
          <path d="M300,116 C352,94 432,128 446,198 C456,254 416,306 360,313 C304,320 252,286 246,224 C240,168 258,130 300,116 Z" />
        </clipPath>
      </defs>

      <path d="M300,118 C295,94 300,80 307,70" fill="none" stroke="#2f9e44" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(316,72) rotate(32)">
        <ellipse cx="0" cy="0" rx="17" ry="8.5" fill="#40c057" />
      </g>
      <g transform="translate(292,62) rotate(-38)">
        <ellipse cx="0" cy="0" rx="14" ry="7" fill="#69db7c" />
      </g>

      <path d="M300,116 C352,94 432,128 446,198 C456,254 416,306 360,313 C304,320 252,286 246,224 C240,168 258,130 300,116 Z" fill="#a44f6f" />

      <g clipPath="url(#goguma-body-clip)">
        <ellipse cx="296" cy="168" rx="62" ry="66" fill="#bd6e8a" opacity="0.5" />
        <ellipse cx="372" cy="296" rx="80" ry="50" fill="#8c3f5c" opacity="0.45" />
        <ellipse cx="412" cy="182" rx="3.5" ry="3.5" fill="#83415c" opacity="0.5" />
        <ellipse cx="276" cy="252" rx="3" ry="3" fill="#83415c" opacity="0.5" />
        <ellipse cx="388" cy="286" rx="2.5" ry="2.5" fill="#83415c" opacity="0.5" />
      </g>

      <ellipse cx="305" cy="226" rx="12" ry="9" fill="#ef9bb0" opacity="0.85" />
      <ellipse cx="389" cy="226" rx="12" ry="9" fill="#ef9bb0" opacity="0.85" />

      <circle cx="324" cy="208" r="9.5" fill="#3a2330" />
      <circle cx="372" cy="208" r="9.5" fill="#3a2330" />
      <circle cx="327" cy="204.5" r="3" fill="#ffffff" />
      <circle cx="375" cy="204.5" r="3" fill="#ffffff" />

      <path d="M336,224 Q348,238 360,224" fill="none" stroke="#5e2f44" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
