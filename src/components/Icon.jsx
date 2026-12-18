const paths = {
  grid: (<><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>),
  gauge: (<><circle cx="12" cy="12" r="10" /><path d="m12 13 5-7M4 15h16" /></>),
  pin: (<><path d="M16 8c0 3-4 7-4 7s-4-4-4-7a4 4 0 1 1 8 0Z" /><circle cx="12" cy="8" r="1" /><path d="m7 13-5 8h20l-5-8M8 17l-2 4m10-4 2 4M8 18h8" /></>),
  user: (<><circle cx="10" cy="7" r="4" /><path d="M3 21v-2a7 7 0 0 1 11.3-5.5M16 18l5-5 2 2-5 5-3 1 1-3Z" /></>),
  box: (<><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z" /><path d="m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5" /></>),
  plus: <path d="M12 2v20M2 12h20" />,
  activity: <path d="M2 12h5l3-7 4 14 3-7h5" />,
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
