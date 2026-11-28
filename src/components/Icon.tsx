import type { IconName } from '../data/portfolio'

const paths: Record<IconName, React.ReactNode> = {
  pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  phone: <path d="m7 3 3 5-3 2a14 14 0 0 0 7 7l2-3 5 3-1 4C10 22 2 14 3 4Z" />,
  car: <><path d="m4 10 2-5h12l2 5M3 10h18v8H3zM5 18v2m14-2v2M6 14h2m8 0h2" /></>,
  construction: <><path d="M3 21h18M7 21V3h3v18M4 6h16l-10-3M17 6v7m-2 0h4v3h-4zM7 10l3 4-3 4" /></>,
  building: <><path d="M4 21V7h7v14M11 3h9v18M2 21h20M7 10v1m0 3v1m7-9h3m-3 4h3m-3 4h3m-2 7v-3" /></>,
  trade: <><path d="M4 10v10h16V10M3 4h18l1 6H2l1-6ZM9 20v-6h6v6M7 4l-1 6m6-6v6m5-6 1 6" /></>,
  plan: <><path d="M5 3h14v18H5zM9 8h6M9 12h6M9 16h3" /><path d="M9 1v4m6-4v4" /></>,
  report: <><path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h6" /></>,
  liquidity: <><path d="M3 8h18v12H3zM3 8V5l15-2v5" /><path d="M15 12h6v5h-6z" /><circle cx="17.5" cy="14.5" r=".5" /></>,
  analysis: <><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 12V9m3 3V6m3 6V8" /></>,
  cost: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M8 5h8v4H8zM8 13h1m3 0h1m3 0h.1M8 17h1m3 0h1m3 0h.1" /></>,
  tax: <><path d="M5 2h14v20l-3-2-4 2-4-2-3 2V2ZM9 15l6-8" /><circle cx="9" cy="7" r="1" /><circle cx="15" cy="15" r="1" /></>,
  shield: <><path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6l8-4Z" /><path d="m8 12 3 3 5-6" /></>,
  team: <><circle cx="9" cy="7" r="3" /><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3" /></>,
  education: <><path d="m2 8 10-5 10 5-10 5-10-5ZM6 10v7c4 3 8 3 12 0v-7m4-2v8" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  plus: <path d="M5 12h14M12 5v14" />,
  minus: <path d="M5 12h14" />,
}

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`icon ${className}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}
