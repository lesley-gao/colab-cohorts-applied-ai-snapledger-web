import Link from "next/link";
import {
  getJustFiledByPhone,
  getPossibleDuplicates,
  formatAmount,
} from "@/lib/receipts";
import AppShell from "@/components/AppShell";

function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

/**
 * Add a receipt (design/snapledger-web.html, W5 · Paper). The one screen
 * the reference itself says has no mobile twin — a laptop can't
 * photograph a till receipt, so this is a drop zone plus a hand-off to
 * the phone, both effectively decorative here since there's no upload
 * backend in this scaffold (no API route to send files to).
 *
 * The reference's recurring-receipt nudge ("this is your 31st NCP Leeds
 * receipt...") needs a weekly-cadence history this seed set doesn't have
 * — every receipt falls inside the same nine days. Swapped for something
 * the data actually supports: a callout that surfaces receipts already
 * flagged as possible duplicates, since that's the failure mode this
 * screen (re-capturing something already emailed in) tends to cause.
 */
export default function AddReceipt() {
  const justFiled = getJustFiledByPhone();
  const duplicates = getPossibleDuplicates();

  return (
    <AppShell active="receipts">
      <div className="topbar">
        <div className="topbar-heading">
          <span className="topbar-title">Add a receipt</span>
          <span className="topbar-subtitle">
            Only needed for things that never arrive by email
          </span>
        </div>
      </div>

      <div className="content">
        <div className="paper-grid">
          <div className="dropzone">
            <div className="dropzone-icon" aria-hidden="true" />
            <div className="dropzone-title">Drop receipts here</div>
            <div className="dropzone-copy">
              PDFs, photos, or a whole folder. We read them, match them to
              a payment and hold them for your next review. No category to
              pick.
            </div>
            <div className="dropzone-actions">
              <button type="button" className="btn btn-primary">
                Choose Files
              </button>
              <button type="button" className="btn btn-secondary">
                Forward By Email
              </button>
            </div>
            <div className="dropzone-email">priya.r@in.snapledger.co.uk</div>
          </div>

          <div className="phone-handoff">
            <div className="phone-handoff-title">Got paper in front of you?</div>
            <div className="qr-decorative" aria-hidden="true">
              {Array.from({ length: 49 }).map((_, i) => (
                <span key={i} className={i % 3 === 0 ? "on" : ""} />
              ))}
            </div>
            <div className="phone-handoff-copy">
              Scan this to open the camera on your phone. Shoot as many as
              you like — they land in the same queue.
            </div>
          </div>
        </div>

        <section className="panel">
          <div className="panel-header">
            <div className="panel-header-title">
              <h2>Just filed</h2>
              <span className="panel-header-count">
                {justFiled.length} from your phone, nothing to fill in
              </span>
            </div>
          </div>

          {justFiled.length === 0 ? (
            <div className="panel-empty">
              Nothing captured by phone yet this week.
            </div>
          ) : (
            <>
              <div className="row row-header just-filed-header">
                <div>Merchant</div>
                <div>Category</div>
                <div>Matched to</div>
                <div style={{ textAlign: "right" }}>VAT</div>
                <div style={{ textAlign: "right" }}>Amount</div>
              </div>
              {justFiled.map((r) => (
                <div className="row just-filed-row" key={r.id}>
                  <div className="cell-merchant">
                    <span className="cell-merchant-name">{r.merchant}</span>
                    <span className="cell-merchant-meta">
                      Photographed {formatShortDate(r.date)}
                    </span>
                  </div>
                  <div className="cell-muted cell-category">{r.category}</div>
                  <div className="cell-mono-muted cell-meta">
                    {r.paymentMatch ?? "—"}
                  </div>
                  <div className="cell-amount cell-vat">
                    {r.vat != null
                      ? new Intl.NumberFormat("en-GB", {
                          style: "currency",
                          currency: r.currency,
                        }).format(r.vat)
                      : "—"}
                  </div>
                  <div className="cell-amount">{formatAmount(r)}</div>
                </div>
              ))}
            </>
          )}
        </section>

        {duplicates.length > 0 && (
          <div className="duplicate-callout">
            <div className="duplicate-callout-copy">
              {duplicates.map((r) => (
                <div key={r.id}>
                  <strong>{r.merchant}</strong>, {formatAmount(r)} on{" "}
                  {formatShortDate(r.date)}: {r.flag}
                </div>
              ))}
            </div>
            <Link href="/review" className="btn btn-secondary">
              Check Review
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
