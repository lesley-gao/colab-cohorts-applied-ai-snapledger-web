import {
  getFiled,
  getFiledBySource,
  getNeedsReview,
  getVatTotalGBP,
  formatAmount,
  formatDateRange,
} from "@/lib/receipts";
import AppShell from "@/components/AppShell";
import Link from "next/link";

/**
 * Home (design/snapledger-web.html, W1). Stat cards are limited to what the
 * seed schema can actually support — "recovered this quarter" and a VAT
 * quarter-progress bar from the reference need data (historical recovery,
 * a filing target) this repo's seed data doesn't model, so they're left out
 * rather than filled with a plausible-looking number.
 */
export default function Home() {
  const needsReview = getNeedsReview();
  const filed = getFiled();
  const bySource = getFiledBySource();
  const vatTotal = getVatTotalGBP();

  const sourceSummary = Object.entries(bySource)
    .map(([source, count]) => `${count} from ${source}`)
    .join(" · ");

  return (
    <AppShell active="home">
      <div className="topbar">
        <div className="topbar-heading">
          <span className="topbar-title">Home</span>
          <span className="topbar-subtitle">{formatDateRange()}</span>
        </div>
        <div className="topbar-actions">
          <Link href="/receipts/add" className="btn btn-secondary">
            Add Receipt
          </Link>
          <Link href="/review" className="btn btn-primary">
            Start Review
          </Link>
        </div>
      </div>

      <div className="content">
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-label">Filed this week</div>
            <div className="stat-value">{filed.length}</div>
            {sourceSummary && (
              <div className="stat-sublabel">{sourceSummary}</div>
            )}
          </div>
          <div className="stat-card">
            <div className="stat-label">Need a decision</div>
            <div className="stat-value warning">{needsReview.length}</div>
            <div className="stat-sublabel">One decision per item</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">VAT recorded (GBP)</div>
            <div className="stat-value">
              {new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP",
              }).format(vatTotal)}
            </div>
            <div className="stat-sublabel">Across this week's receipts</div>
          </div>
        </div>

        <section className="panel">
          <div className="panel-header">
            <div className="panel-header-title">
              <h2>Needs you</h2>
              <span className="panel-header-count">
                {needsReview.length} item{needsReview.length === 1 ? "" : "s"}
              </span>
            </div>
            <Link href="/review" className="panel-header-link">
              Review all
            </Link>
          </div>

          {needsReview.length === 0 ? (
            <div className="panel-empty">
              Nothing waiting on you — everything filed itself this week.
            </div>
          ) : (
            <>
              <div className="row row-header needs-you-header">
                <div>Merchant</div>
                <div>Why it stopped</div>
                <div>Suggested</div>
                <div style={{ textAlign: "right" }}>Amount</div>
              </div>
              {needsReview.map((r) => (
                <div className="row needs-you-row" key={r.id}>
                  <div className="cell-merchant">
                    <span className="cell-merchant-name">{r.merchant}</span>
                    <span className="cell-merchant-meta">
                      {r.location} · {formatShortDate(r.date)}
                    </span>
                  </div>
                  <div className="cell-muted cell-reason">{r.flag}</div>
                  <div className="cell-muted cell-category">{r.category}</div>
                  <div className="cell-amount">{formatAmount(r)}</div>
                </div>
              ))}
            </>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div className="panel-header-title">
              <h2>Filed without you</h2>
              <span className="panel-header-count">
                {filed.length} this week
              </span>
            </div>
            <span className="panel-header-link">See all</span>
          </div>

          {filed.length === 0 ? (
            <div className="panel-empty">Nothing filed yet this week.</div>
          ) : (
            <>
              <div className="row row-header filed-header">
                <div>Merchant</div>
                <div>Category</div>
                <div>Matched to</div>
                <div style={{ textAlign: "right" }}>Amount</div>
              </div>
              {filed.map((r) => (
                <div className="row filed-row" key={r.id}>
                  <div className="cell-merchant-name">{r.merchant}</div>
                  <div className="cell-muted cell-category">{r.category}</div>
                  <div className="cell-mono-muted cell-meta">
                    {r.paymentMatch ?? "—"}
                  </div>
                  <div className="cell-amount">{formatAmount(r)}</div>
                </div>
              ))}
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
}

function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}
