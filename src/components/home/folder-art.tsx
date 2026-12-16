export function FolderArt() {
  return (
    <svg className="pinArt" viewBox="0 0 450 310" aria-hidden="true">
      <defs>
        <linearGradient id="pouch" x2=".2" y2="1">
          <stop stopColor="#7587ff" />
          <stop offset="1" stopColor="#3543eb" />
        </linearGradient>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="#172951" opacity=".3" />
        </pattern>
      </defs>
      <ellipse
        cx="231"
        cy="272"
        rx="167"
        ry="13"
        fill="#2033bc"
        opacity=".13"
      />
      <g
        stroke="#182452"
        strokeWidth="3.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M22 167Q-6 59 170 58T407 192Q453 283 275 265"
          fill="none"
          strokeDasharray="5 8"
          strokeWidth="2"
        />
        <path
          d="M106 255 82 95Q80 79 95 79H160L183 101H341Q357 101 354 119L341 261Z"
          fill="#2d39ac"
        />
        <g className="pinFloat">
          <g transform="rotate(-13 170 131)">
            <rect
              x="103"
              y="56"
              width="137"
              height="145"
              rx="9"
              fill="#fffef6"
            />
            <rect x="115" y="68" width="113" height="100" fill="#a5ddff" />
            <circle cx="195" cy="94" r="14" fill="#ffda59" />
            <path
              d="M115 134 150 96 183 137 202 120 228 151V168H115Z"
              fill="#6ace9e"
            />
            <path
              d="M116 151 145 131 180 155 228 134V168H116Z"
              fill="#128078"
            />
          </g>
          <g transform="rotate(12 285 110)">
            <path
              d="M219 184V35Q219 24 230 24H311L349 62V184Z"
              fill="#fffef8"
            />
            <path d="M311 24V62H349" fill="#ffd4c5" />
            <rect x="238" y="70" width="77" height="38" rx="8" fill="#ff7059" />
            <text
              x="250"
              y="97"
              fontSize="24"
              fontWeight="900"
              fill="#192250"
              stroke="none"
            >
              PDF
            </text>
            <path d="M237 125H328M237 138H303" />
          </g>
        </g>
        <path
          d="M117 266Q103 266 101 251L81 155Q79 139 97 139H189L211 158H365Q380 158 376 175L350 255Q346 267 331 267Z"
          fill="url(#pouch)"
        />
        <path d="M105 245H348L343 261H114Z" stroke="none" fill="url(#dots)" />
        <g transform="translate(203 184) rotate(8)">
          <path d="M0 0H45L36 11V24L45 33H0L10 24V11Z" fill="#fff" />
          <path d="M23 33V55" stroke="#fff" strokeWidth="5" />
        </g>
        <g transform="translate(335 174) rotate(11)">
          <rect width="73" height="73" rx="19" fill="#d0fa71" />
          <path
            d="M19 29H54L43 18M54 44H19L30 55"
            fill="none"
            strokeWidth="5"
          />
        </g>
        <path
          d="M50 52Q51 76 73 78Q51 80 50 104Q48 80 27 78Q48 76 50 52Z"
          fill="#ffd950"
        />
        <path d="M387 80V108M373 94H401M67 225V245M57 235H77" strokeWidth="5" />
        <circle cx="172" cy="24" r="6" fill="#ff7857" />
        <circle cx="40" cy="182" r="7" fill="#bbf274" />
      </g>
    </svg>
  );
}
