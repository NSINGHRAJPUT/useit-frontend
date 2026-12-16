export function FolderArt() {
  return (
    <svg className="pinArt" viewBox="0 0 540 390" aria-hidden="true">
      <defs>
        {(
          [
            ["sky", "#478c99", "#ffe4ac"],
            ["lake", "#7cc6ba", "#10494c"],
            ["paper", "#fffdf1", "#e5dac0"],
            ["tomato", "#ff926b", "#da3926"],
            ["lime", "#f5ffa7", "#b8e671"],
          ] as const
        ).map(([id, a, b]) => (
          <linearGradient key={id} id={id} x2=".25" y2="1">
            <stop stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <clipPath id="frame">
          <rect x="134" y="75" width="260" height="208" rx="9" />
        </clipPath>
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".66"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <path
          id="fir"
          d="M0 0 -3 9 -1 8 -6 17 -3 16 -8 26 -4 24 -10 35 10 35 4 24 8 26 3 16 6 17 1 8 3 9Z"
        />
      </defs>
      <g
        fill="none"
        stroke="#c6f3db"
        strokeWidth=".75"
        opacity=".22"
        transform="rotate(-23 268 200)"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <ellipse
            key={i}
            cx="268"
            cy="200"
            rx={243 + i * 15}
            ry={121 + i * 14}
          />
        ))}
      </g>
      <g className="printStack">
        <g transform="rotate(12 265 190)" className="paperShadow">
          <rect
            x="143"
            y="55"
            width="281"
            height="254"
            rx="19"
            fill="#7cb9ac"
            stroke="#e3fff3"
          />
          <rect
            x="148"
            y="52"
            width="278"
            height="253"
            rx="18"
            fill="#bef1da"
          />
        </g>
        <g transform="rotate(-9 264 190)" className="paperShadow">
          <rect
            x="119"
            y="63"
            width="290"
            height="262"
            rx="20"
            fill="#b8b5a6"
          />
          <rect
            x="119"
            y="60"
            width="290"
            height="261"
            rx="20"
            fill="url(#paper)"
            stroke="white"
          />
          <g clipPath="url(#frame)">
            <path fill="url(#sky)" d="M134 75h260v210H134z" />
            <circle cx="291" cy="140" r="36" fill="#ffe8ab" />
            <path
              fill="#799997"
              d="m130 140 36 14 24-9 51 27 24-15 28 13 40-42 9 3 43-46 20 20v145H130Z"
            />
            <path
              fill="#316469"
              d="m128 167 38-31 23 8 35-42 31 39 13 4 21 39 27 18-188 26Z"
            />
            <path
              fill="#f5dfb6"
              d="m189 144 35-42 31 39-20-12 4 10-15-13-13 26 3-19-12 11 5-10Z"
            />
            <path
              fill="#194d51"
              d="m130 147 39 12 42 32 51 21 51-27 57-52 38-12v108H130Z"
            />
            <path fill="url(#lake)" d="M130 204h270v84H130z" />
            {Array.from({ length: 44 }, (_, i) => (
              <path
                key={i}
                d={`M${137 + ((i * 119) % 245)} ${206 + ((i * 17) % 77)}h${6 + (i % 23)}`}
                stroke="#b8e5cb"
                opacity=".4"
              />
            ))}
            <path
              fill="#0e3837"
              d="M132 169 230 217 133 226ZM402 146 315 207 404 210ZM400 221 264 281 400 291Z"
            />
            {Array.from({ length: 86 }, (_, i) => {
              const side = i % 3,
                k = (i * 37) % 100,
                x = side === 0 ? 133 + k : 397 - k * 0.83,
                y =
                  side === 0
                    ? 180 + k * 0.4
                    : side === 1
                      ? 165 + k * 0.44
                      : 245 + k * 0.44,
                scale = (1 - k / 118) * (0.4 + (i % 7) * 0.15);
              return (
                <use
                  href="#fir"
                  key={i}
                  fill={side === 2 ? "#072c2b" : "#103d3b"}
                  transform={`translate(${x} ${y - 34 * scale}) scale(${scale})`}
                />
              );
            })}
            <path
              stroke="#163c39"
              fill="none"
              strokeWidth="1.5"
              d="M304 105q5 0 7 4 2-5 8-6m-31 17q4-1 6 3 1-4 6-5"
            />
            <rect
              x="134"
              y="75"
              width="260"
              height="208"
              filter="url(#grain)"
              opacity=".18"
            />
          </g>
          <text
            x="140"
            y="306"
            fontSize="11"
            letterSpacing="2"
            fill="#34574d"
            fontFamily="monospace"
          >
            ALPINE / 01
          </text>
          <text x="357" y="306" fontSize="12" fontWeight="700" fill="#34574d">
            JPG
          </text>
        </g>
      </g>
      <g className="floatPdf">
        <g transform="translate(356 206) rotate(12)" className="paperShadow">
          <path
            d="M0 16Q0 0 16 0H76L112 36V122Q112 140 94 140H16Q0 140 0 123Z"
            fill="url(#tomato)"
            stroke="#ffb997"
            strokeWidth="1.5"
          />
          <path d="M76 0V22Q76 36 90 36H112Z" fill="#ffd4b5" />
          <path
            d="M19 40H54M19 52H71M19 64H44"
            stroke="#fff"
            opacity=".65"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text
            x="15"
            y="118"
            fill="#fff"
            fontSize="37"
            fontWeight="760"
            letterSpacing="-1"
          >
            PDF
          </text>
        </g>
      </g>
      <g className="floatCut">
        <g className="paperShadow" transform="translate(48 108) rotate(-15)">
          <rect width="94" height="94" rx="26" y="5" fill="#7aa341" />
          <rect
            width="94"
            height="94"
            rx="26"
            fill="url(#lime)"
            stroke="#fcffdb"
            strokeWidth="2"
          />
          <g stroke="#143e33" strokeWidth="5" fill="none" strokeLinecap="round">
            <circle cx="31" cy="32" r="9" />
            <circle cx="31" cy="63" r="9" />
            <path d="m38 38 33 31M38 57l33-31" />
          </g>
        </g>
      </g>
      <path
        fill="#efffaf"
        d="M460 68q0 28 25 28-25 0-25 28 0-28-25-28 25 0 25-28M83 255q0 19 17 19-17 0-17 19 0-19-17-19 17 0 17-19"
      />
    </svg>
  );
}
