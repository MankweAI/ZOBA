import { useId } from "react";

export function BrandMark() {
  const rawId = useId();
  const fadeId = `zoba-arc-fade-${rawId.replace(/:/g, "")}`;

  return (
    <span className="brand-mark">
      <svg
        width="60"
        height="38"
        viewBox="0 0 60 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-logo-svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient
            id={fadeId}
            gradientUnits="userSpaceOnUse"
            cx="34.2"
            cy="13.2"
            r="12.5"
          >
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0" />
            <stop offset="45%" stopColor="#cbd5e1" stopOpacity="0.42" />
            <stop offset="88%" stopColor="#cbd5e1" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* 3-stage Gestalt arc: normal bottom -> hairline crown -> diminished fade at 2 o'clock */}
        <path
          d="M 28.91 31.69 A 16.1 16.1 0 1 1 33.93 12.97 L 33.72 13.05 C 32.21 9.59 29.44 6.75 26.10 5.15 C 22.76 3.56 18.88 3.22 15.38 4.16 C 11.87 5.11 8.77 7.34 6.76 10.29 C 4.76 13.25 3.87 16.90 4.26 20.40 C 4.66 23.90 6.34 27.21 8.89 29.58 C 11.44 31.94 14.83 33.35 18.28 33.49 C 21.72 33.63 25.19 32.50 27.90 30.39 A 0.82 0.82 0 0 0 28.91 31.69 Z"
          fill={`url(#${fadeId})`}
        />

        {/* Z */}
        <path
          d="M 15.6 14.8 H 21.7 V 16.15 L 17.35 21.85 H 21.7 V 23.2 H 15.5 V 21.85 L 19.85 16.15 H 15.6 Z"
          fill="#f8fafc"
        />

        {/* O as solid amber circle bridging the 3 o'clock mouth */}
        <circle cx="30.2" cy="19" r="4.2" fill="#f59e0b" />

        {/* B */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 38.8 14.8 H 42.3 A 2.15 2.025 0 0 1 42.3 18.85 A 2.35 2.175 0 0 1 42.3 23.2 H 38.8 Z M 40.15 16.05 H 42.1 A 1.05 1.05 0 0 1 42.1 18.15 H 40.15 Z M 40.15 19.45 H 42.2 A 1.25 1.25 0 0 1 42.2 21.95 H 40.15 Z"
          fill="#f8fafc"
        />

        {/* A */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 51.8 14.8 H 53.2 L 56.3 23.2 H 54.8 L 54.05 21.05 H 50.95 L 50.2 23.2 H 48.7 Z M 52.5 16.65 L 51.35 19.85 H 53.65 Z"
          fill="#f8fafc"
        />
      </svg>
    </span>
  );
}
