import Link from "next/link";
import { getNeedsReview } from "@/lib/receipts";
import { NAV_ITEMS } from "@/components/nav-icons";

/**
 * Desktop nav (design/snapledger-web.html, <Sidebar/>, width 240).
 * Only "Home" is a real route so far — other destinations render inert until
 * their stories build the page behind them, rather than link to a 404.
 */
export default function Sidebar({ active = "home" }) {
  const counts = { needsReview: getNeedsReview().length };

  return (
    <nav className="sidebar" aria-label="Primary">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark">S</span>
        <span>SnapLedger</span>
      </div>
      <div className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, href, Icon, badgeKey }) => {
          const isActive = key === active;
          const badge = badgeKey ? counts[badgeKey] : null;
          const className = `sidebar-nav-item${isActive ? " active" : ""}`;
          const content = (
            <>
              <Icon />
              <span className="sidebar-nav-label">{label}</span>
              {badge != null && (
                <span className="sidebar-nav-badge">{badge}</span>
              )}
            </>
          );
          return href ? (
            <Link key={key} href={href} className={className}>
              {content}
            </Link>
          ) : (
            <div key={key} className={className}>
              {content}
            </div>
          );
        })}
      </div>
      <div className="sidebar-user">
        <div className="sidebar-user-avatar">PR</div>
        <div>
          <div className="sidebar-user-name">Priya Raman</div>
          <div className="sidebar-user-email">priya@ramandesign.co.uk</div>
        </div>
      </div>
    </nav>
  );
}
