/**
 * Nav glyphs shared by the desktop sidebar and the mobile bottom nav.
 * Kept as plain inline SVG — no icon library per CLAUDE.md (no new deps).
 */

const common = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function HomeIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M3 9.5 12 3l9 6.5V21H3z" />
    </svg>
  );
}

export function ReviewIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ReceiptsIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v5h5" />
    </svg>
  );
}

export function TransactionsIcon(props) {
  return (
    <svg {...common} {...props}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </svg>
  );
}

export function ClientsIcon(props) {
  return (
    <svg {...common} {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
    </svg>
  );
}

export function SettingsIcon(props) {
  return (
    <svg {...common} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6 1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.35.44.62.79.73" />
    </svg>
  );
}

/** Ordered nav destinations. `badge` is a function of the sidebar's counts. */
export const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/", Icon: HomeIcon },
  { key: "review", label: "Review", href: null, Icon: ReviewIcon, badgeKey: "needsReview" },
  { key: "receipts", label: "Receipts", href: null, Icon: ReceiptsIcon },
  { key: "transactions", label: "Transactions", href: null, Icon: TransactionsIcon },
  { key: "clients", label: "Clients", href: null, Icon: ClientsIcon },
  { key: "settings", label: "Settings", href: null, Icon: SettingsIcon },
];
