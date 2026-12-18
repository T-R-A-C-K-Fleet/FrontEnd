const paths = {
  grid: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>),
  gauge: (<><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 14 4-5M5 18h14" /></>),
  pin: (<><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /><path d="M3 20h18" /></>),
  user: (<><circle cx="10" cy="7" r="4" /><path d="M3 21v-2a7 7 0 0 1 11.3-5.5M16 18l5-5 2 2-5 5-3 1 1-3Z" /></>),
  box: (<><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" /><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5" /></>),
  plus: <path d="M12 5v14M5 12h14" />,
  truck: (<><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  trend: (<><path d="m3 16 6-6 4 4 8-9" /><path d="M15 5h6v6" /></>),
  bell: <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />,
  search: (<><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>),
};

export default function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.grid}
    </svg>
  );
}
