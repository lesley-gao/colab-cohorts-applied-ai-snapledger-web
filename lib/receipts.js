import receipts from "@/data/receipts.json";

/**
 * Seed-data access for SnapLedger v0.1.
 * Build features on these helpers rather than importing the JSON directly —
 * when receipts later come from somewhere real, only this file changes.
 */

/** All receipts, newest first. */
export function getReceipts() {
  return [...receipts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** One receipt, or undefined. */
export function getReceipt(id) {
  return receipts.find((r) => r.id === id);
}

/** Receipts waiting on a human decision. */
export function getNeedsReview() {
  return getReceipts().filter((r) => r.status === "needs_review");
}

/** Receipts filed without intervention. */
export function getFiled() {
  return getReceipts().filter((r) => r.status === "filed");
}

/** "£42.50" / "€76.90" — display formatting for totals. */
export function formatAmount(receipt) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: receipt.currency,
  }).format(receipt.total);
}

/** Earliest and latest receipt date in the seed set, as Date objects. */
export function getDateRange() {
  const dates = getReceipts().map((r) => new Date(r.date));
  return {
    start: new Date(Math.min(...dates)),
    end: new Date(Math.max(...dates)),
  };
}

/** "7–12 Jul" — a short label for getDateRange(). */
export function formatDateRange() {
  const { start, end } = getDateRange();
  const day = (d) => d.getDate();
  const month = (d) => d.toLocaleDateString("en-GB", { month: "short" });
  if (month(start) === month(end)) {
    return `${day(start)}–${day(end)} ${month(end)}`;
  }
  return `${day(start)} ${month(start)} – ${day(end)} ${month(end)}`;
}

/**
 * Sum of VAT recorded across GBP receipts (vat: null means no VAT line, not
 * zero, so it's excluded rather than treated as 0). Kept GBP-only because
 * summing across currencies without a conversion rate would misrepresent
 * the total.
 */
export function getVatTotalGBP() {
  return getReceipts()
    .filter((r) => r.currency === "GBP" && r.vat != null)
    .reduce((sum, r) => sum + r.vat, 0);
}

/** Filed-receipt counts grouped by capture source ("email" / "photo"). */
export function getFiledBySource() {
  return getFiled().reduce((counts, r) => {
    counts[r.source] = (counts[r.source] ?? 0) + 1;
    return counts;
  }, {});
}

/**
 * Whether a receipt's hold-up is specifically the business/personal call
 * (design/snapledger-web.html W3), rather than a routine approve/dismiss
 * (W2). Read from the existing `flag` text rather than a new field, since
 * that's the one place the seed data already says so.
 */
export function needsBusinessOrPersonalCall(receipt) {
  return /business or personal/i.test(receipt.flag ?? "");
}

/** Distinct merchants already known to be paid on a personal card. */
export function getPersonalCardMerchants() {
  const merchants = getReceipts()
    .filter((r) => r.card === "personal")
    .map((r) => r.merchant);
  return [...new Set(merchants)];
}

/** Receipts already matched to a bank payment. */
export function getMatched() {
  return getReceipts().filter((r) => r.paymentMatch != null);
}

/** Receipts captured by phone photo and already filed. */
export function getJustFiledByPhone() {
  return getFiled().filter((r) => r.source === "photo");
}

/** Receipts whose flag calls out a likely duplicate of another receipt. */
export function getPossibleDuplicates() {
  return getReceipts().filter((r) => /duplicate/i.test(r.flag ?? ""));
}
