import Link from "next/link";
import {
  getReceipts,
  getFiled,
  getNeedsReview,
  getMatched,
  getPersonalCardMerchants,
} from "@/lib/receipts";

const CONNECTIONS = [
  { name: "Gmail", detail: "priya@ramandesign.co.uk" },
  { name: "Starling", detail: "Business account · via FreeAgent" },
  { name: "FreeAgent", detail: "Raman Design Ltd" },
];

/**
 * Setup (design/snapledger-web.html, W4). Standalone flow — no sidebar,
 * matching the reference.
 *
 * Scoped down from the reference, same rule as /review: no fabricated
 * numbers. The three connection cards are static illustrative copy (this
 * is an onboarding screen, not receipt data, so there's nothing to derive
 * them from — same category as the sidebar's hardcoded "Priya Raman").
 * The "90-day proof" stat grid below is computed from the real seed data
 * instead of the reference's invented figures. Left out entirely: the
 * "compared against what you filed yourself" table and the "expenses you
 * hadn't claimed" callout — both need a self-filed-vs-extracted comparison
 * this repo has no data model for.
 */
export default function Setup() {
  const receipts = getReceipts();
  const filed = getFiled();
  const needsReview = getNeedsReview();
  const matched = getMatched();
  const personalCardMerchants = getPersonalCardMerchants();

  return (
    <div className="setup-shell">
      <div className="setup-topbar">
        <div className="sidebar-brand" style={{ padding: 0 }}>
          <span className="sidebar-brand-mark">S</span>
          <span>SnapLedger</span>
        </div>
        <div className="topbar-subtitle">
          Setting up for priya@ramandesign.co.uk
        </div>
      </div>

      <div className="setup-content">
        <div className="setup-inner">
          <div className="setup-heading">
            <h1>Three connections, then it runs itself</h1>
            <p>
              Read-only access to your inbox and bank feed. SnapLedger never
              moves money and nothing reaches FreeAgent until you approve it.
            </p>
          </div>

          <div className="connection-grid">
            {CONNECTIONS.map((c) => (
              <div className="connection-card" key={c.name}>
                <div className="connection-icon" aria-hidden="true" />
                <div className="connection-text">
                  <div className="connection-name">{c.name}</div>
                  <div className="connection-detail">{c.detail}</div>
                </div>
                <div className="connection-check" aria-label="Connected">
                  ✓
                </div>
              </div>
            ))}
          </div>

          <div className="personal-card-panel">
            <div className="personal-card-copy">
              <div className="personal-card-title">
                Anything on a personal card?
              </div>
              <div className="personal-card-detail">
                Tell us once. These never appear in your business feed, so
                nothing else will ever chase them.
              </div>
            </div>
            <div className="chip-row">
              {personalCardMerchants.map((m) => (
                <div className="chip" key={m}>
                  {m}
                </div>
              ))}
              <div className="chip chip-dashed">Add another</div>
            </div>
          </div>

          <div className="setup-divider" />

          <div className="setup-heading">
            <h2>Here&apos;s what&apos;s already loaded</h2>
            <p>Read from your inbox and matched against your bank feed.</p>
          </div>

          <div className="stat-grid stat-grid-4">
            <div className="stat-card">
              <div className="stat-label">Receipts loaded</div>
              <div className="stat-value">{receipts.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Matched to a payment</div>
              <div className="stat-value">{matched.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Filed automatically</div>
              <div className="stat-value">{filed.length}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Need a decision</div>
              <div className="stat-value warning">{needsReview.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="setup-footer">
        <div className="setup-footer-inner">
          <div className="setup-footer-note">
            You can change any of this later in Settings.
          </div>
          <div className="review-decision-actions">
            <Link href="/" className="btn btn-secondary">
              Skip For Now
            </Link>
            <Link href="/review" className="btn btn-primary">
              Review The {needsReview.length} Open Items
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
