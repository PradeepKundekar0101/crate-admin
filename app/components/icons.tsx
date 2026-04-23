"use client";
import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

const createIcon = (children: React.ReactNode) => (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" {...props}>
    {children}
  </svg>
);

export const Icon = {
  dash: createIcon(<><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></>),
  orders: createIcon(<><path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8L4 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></>),
  products: createIcon(<><path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z"/><path d="M3.5 8 12 12.5 20.5 8"/><path d="M12 21v-8.5"/></>),
  customers: createIcon(<><circle cx="9" cy="9" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="8" r="2.3"/><path d="M15 14.5a4 4 0 0 1 5.5 3.8"/></>),
  reports: createIcon(<><path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M14 3v5h5"/><path d="M8 13h8M8 17h5"/></>),
  discounts: createIcon(<><path d="M8 16 16 8"/><circle cx="9" cy="9" r="1.5"/><circle cx="15" cy="15" r="1.5"/><path d="M4 12v-3a2 2 0 0 1 2-2h3l2-2h2l2 2h3a2 2 0 0 1 2 2v3l2 2v2l-2 2v3a2 2 0 0 1-2 2h-3l-2 2h-2l-2-2H6a2 2 0 0 1-2-2v-3l-2-2v-2l2-2Z"/></>),
  integ: createIcon(<><path d="M9 3v4a2 2 0 0 1-2 2H3"/><rect x="3" y="9" width="8" height="12" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></>),
  help: createIcon(<><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 .1c0 2-2.5 2.4-2.5 4"/><circle cx="12" cy="17" r=".5" fill="currentColor"/></>),
  settings: createIcon(<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></>),
  search: createIcon(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>),
  bell: createIcon(<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Z"/><path d="M10 21a2 2 0 0 0 4 0"/></>),
  chat: createIcon(<><path d="M21 12a8 8 0 1 1-3.5-6.6L21 4l-1.4 3.5A7.9 7.9 0 0 1 21 12Z"/></>),
  chev: (props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14" {...props}><path d="m6 9 6 6 6-6"/></svg>,
  up: (props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10" {...props}><path d="m6 15 6-6 6 6"/></svg>,
  down: (props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10" {...props}><path d="m6 9 6 6 6-6"/></svg>,
  dollar: createIcon(<><path d="M12 3v18"/><path d="M17 7H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H7"/></>),
  cart: createIcon(<><path d="M3 4h2l2.5 11.5a2 2 0 0 0 2 1.5h7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></>),
  users: createIcon(<><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></>),
  dots: (props: IconProps) => <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" {...props}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>,
  filter: createIcon(<><path d="M3 5h18M6 12h12M10 19h4"/></>),
  plus: (props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width="14" height="14" {...props}><path d="M12 5v14M5 12h14"/></svg>,
  export: createIcon(<><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></>),
  eye: createIcon(<><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>),
  mail: createIcon(<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>),
  lock: createIcon(<><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 1 1 8 0v3"/></>),
  arrow: createIcon(<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>),
  google: (props: IconProps) => <svg viewBox="0 0 24 24" width="18" height="18" {...props}><path fill="#EA4335" d="M12 10v4h5.6c-.3 1.5-1.6 4.4-5.6 4.4A6.4 6.4 0 1 1 12 5.6c2 0 3.4.9 4.2 1.6l2.8-2.7A10 10 0 1 0 12 22c5.8 0 9.6-4 9.6-9.8 0-.7 0-1.2-.2-1.7H12Z"/></svg>,
  check: (props: IconProps) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" {...props}><path d="m5 12 5 5 9-10"/></svg>,
  menu: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" width="22" height="22" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
};
