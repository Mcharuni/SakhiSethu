export default function BrandLogoMark({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="brand-emblem-svg"
      aria-hidden="true"
    >
      {/* Soft blush backdrop */}
      <circle cx="32" cy="32" r="30" fill="#FCEBF1" stroke="#E8C7D3" strokeWidth="1.5" />
      {/* Botanical leaves curve on left */}
      <path
        d="M20 48C12 42 10 31 15 21C17 17 20 14 24 12"
        stroke="#60365F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M14 37C9 35 8 30 11 26C14 29 15 33 14 37Z" fill="#D9A7B5" />
      <path d="M16 26C12 22 13 17 17 15C19 19 19 23 16 26Z" fill="#60365F" />
      <path d="M21 44C16 45 14 42 15 38C18 39 20 41 21 44Z" fill="#F0D77B" />
      {/* Graceful feminine head & flowing hair profile */}
      <path
        d="M36 16C29.5 16 25 21 25 27.5C25 31 26.5 34 28.5 36.2C27.2 38.8 25.5 41.8 23.5 44.5C27.5 47.2 32.5 48.2 38 47.4C41.8 46.8 45.2 44.8 47.5 41.8C44.5 39.2 43.2 36.2 43.8 32.2C44.8 25.4 44.2 16 36 16Z"
        fill="#60365F"
      />
      {/* Profile contour highlight */}
      <path
        d="M35.5 21.5C38.5 21.5 40.5 23.8 40.5 26.8C40.5 28.5 41.6 29.5 41.9 30.4C42.1 31.1 41.2 31.6 40.6 32C40.5 33.4 39.5 35.1 37.6 35.4C35.8 35.7 34.4 34.9 33.8 33.8"
        stroke="#FCEBF1"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Delicate floral accent on right */}
      <path d="M46 24C50 22 53 25 52 29C48 29 46 27 46 24Z" fill="#D9A7B5" />
      <path d="M48 33C52 32 54 36 51 39C48 38 47 35 48 33Z" fill="#C85A82" opacity="0.8" />
    </svg>
  );
}
