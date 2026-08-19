import Link from "next/link";
import { getNeedsReview } from "@/lib/receipts";
import { NAV_ITEMS } from "@/components/nav-icons";

/**
 * Phone-width counterpart to <Sidebar/> — the design reference is
 * desktop-only (design/README.md), so this bottom tab bar is derived, not
 * pixel-matched to anything. Fixed to the viewport foot, icon-only to fit
 * six destinations at ~390px.
 */
export default function MobileNav({ active = "home" }) {
  const counts = { needsReview: getNeedsReview().length };

  return (
    <nav className="mobile-nav" aria-label="Primary">
      {NAV_ITEMS.map(({ key, label, href, Icon, badgeKey }) => {
        const isActive = key === active;
        const badge = badgeKey ? counts[badgeKey] : null;
        const className = `mobile-nav-item${isActive ? " active" : ""}`;
        const content = (
          <>
            <Icon width={20} height={20} />
            {badge != null && (
              <span className="mobile-nav-badge">{badge}</span>
            )}
          </>
        );
        return href ? (
          <Link key={key} href={href} className={className} aria-label={label}>
            {content}
          </Link>
        ) : (
          <div key={key} className={className} aria-label={label}>
            {content}
          </div>
        );
      })}
    </nav>
  );
}
