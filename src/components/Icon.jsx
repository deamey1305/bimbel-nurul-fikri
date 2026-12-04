// Ikon garis sederhana (24x24). Dibuat sendiri, tanpa pustaka ikon tambahan.
const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 13l4 4L19 7',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  teacher: `${circle(12, 8, 4)}M4 21c0-4 3.5-6 8-6s8 2 8 6`,
  users: `${circle(9, 8, 3.5)}M2.5 20c0-3.6 2.9-5.5 6.5-5.5s6.5 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.5 2 3.5 5.2`,
  book: 'M4 5.5C4 4.7 4.7 4 5.5 4H19v15H5.5c-.8 0-1.5.7-1.5 1.5zM8 8h7M8 11.5h5',
  clock: `${circle(12, 12, 9)}M12 7v5l3.5 2`,
  target: `${circle(12, 12, 9)}${circle(12, 12, 5)}${circle(12, 12, 1)}`,
  compass: `${circle(12, 12, 9)}M15.8 8.2l-2.1 5.5-5.5 2.1 2.1-5.5z`,
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  pin: `M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z${circle(12, 10, 2.5)}`,
}

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
