import Link from "next/link";
import {
  getNeedsReview,
  getFiled,
  formatAmount,
  needsBusinessOrPersonalCall,
} from "@/lib/receipts";
import AppShell from "@/components/AppShell";

function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

/**
 * Review (design/snapledger-web.html W2 "list beside detail" and W3
 * "business or personal"). One shared component for both /review and
 * /review/[id]: the list and detail panes are both always in the DOM, and
 * CSS decides which one phone width shows via `mobileView`, so there's no
 * duplicated markup between the index route and the detail route.
 *
 * Left out versus the reference: confidence %, the "why this match"
 * reasoning card, the audit trail, rebill status and the document preview
 * all need fields data/receipts.json doesn't have (see PR notes) — this
 * renders only what the seed schema actually carries.
 */
export default function ReviewShell({ activeId, mobileView }) {
  const queue = getNeedsReview();
  const filedCount = getFiled().length;

  if (queue.length === 0) {
    return (
      <AppShell active="review">
        <div className="topbar">
          <div className="topbar-heading">
            <span className="topbar-title">Review</span>
            <span className="topbar-subtitle">Nothing waiting</span>
          </div>
        </div>
        <div className="content">
          <div className="panel panel-empty">
            Nothing waiting on you — everything filed itself this week.
          </div>
        </div>
      </AppShell>
    );
  }

  const active = queue.find((r) => r.id === activeId) ?? queue[0];
  const activeIndex = queue.findIndex((r) => r.id === active.id);
  const isBusinessOrPersonal = needsBusinessOrPersonalCall(active);

  return (
    <AppShell active="review">
      <div className="topbar">
        <div className="topbar-heading">
          <span className="topbar-title">Review</span>
          <span className="topbar-subtitle">
            {queue.length} item{queue.length === 1 ? "" : "s"} left
          </span>
        </div>
        <div className="topbar-actions">
          <button type="button" className="btn btn-secondary">
            Approve All {queue.length}
          </button>
        </div>
      </div>

      <div className={`review-split mobile-${mobileView}`}>
        <div className="review-list-pane">
          <div className="review-list-label">Waiting on you</div>
          {queue.map((r) => {
            const isActive = r.id === active.id;
            return (
              <Link
                key={r.id}
                href={`/review/${r.id}`}
                className={`review-list-item${isActive ? " active" : ""}`}
              >
                <div className="review-list-item-top">
                  <span className="review-list-item-merchant">
                    {r.merchant}
                  </span>
                  <span className="review-list-item-amount">
                    {formatAmount(r)}
                  </span>
                </div>
                <div className="review-list-item-meta">
                  {r.location} · {formatShortDate(r.date)} · {r.category}
                </div>
                <div className="review-list-item-flag">{r.flag}</div>
              </Link>
            );
          })}
          <div className="review-list-footer">
            {filedCount} filed without you this week
          </div>
        </div>

        <div className="review-detail-pane">
          <Link href="/review" className="review-detail-back">
            ← All items
          </Link>
          <div className="review-detail-scroll">
            <div className="review-detail-header">
              <div>
                {isBusinessOrPersonal && (
                  <div className="review-detail-eyebrow">
                    Needs your call
                  </div>
                )}
                <div className="review-detail-merchant">
                  {active.merchant}
                </div>
                <div className="review-detail-meta">
                  {active.location} · {formatShortDate(active.date)} ·{" "}
                  {active.card === "personal" ? "Personal card" : "Business card"}
                </div>
              </div>
              <div className="review-detail-amount">
                {formatAmount(active)}
              </div>
            </div>

            <div className="panel review-detail-card">
              <div className="review-field-row">
                <div className="review-field-label">Category</div>
                <div className="review-field-value">{active.category}</div>
                <div className="review-field-change">Change</div>
              </div>
              <div className="review-field-row">
                <div className="review-field-label">Matched to</div>
                <div className="review-field-value cell-mono-muted">
                  {active.paymentMatch ?? "No matching payment found"}
                </div>
                <div className="review-field-change">Change</div>
              </div>
              {active.vat != null && (
                <div className="review-field-row">
                  <div className="review-field-label">VAT</div>
                  <div className="review-field-value cell-mono-muted">
                    {new Intl.NumberFormat("en-GB", {
                      style: "currency",
                      currency: active.currency,
                    }).format(active.vat)}
                  </div>
                  <div className="review-field-change">Change</div>
                </div>
              )}
            </div>

            <div className="panel review-detail-card">
              <div className="review-reason-title">
                {isBusinessOrPersonal
                  ? "Business or personal?"
                  : "Why this needs your input"}
              </div>
              <div className="review-reason-body">{active.flag}</div>
            </div>
          </div>

          <div className="review-decision-bar">
            <div className="review-decision-note">
              Item {activeIndex + 1} of {queue.length} · nothing reaches
              FreeAgent until you approve
            </div>
            <div className="review-decision-actions">
              {isBusinessOrPersonal ? (
                <>
                  <button type="button" className="btn btn-secondary">
                    Personal
                  </button>
                  <button type="button" className="btn btn-primary">
                    Business
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="btn btn-secondary">
                    Dismiss
                  </button>
                  <button type="button" className="btn btn-primary">
                    Approve
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
