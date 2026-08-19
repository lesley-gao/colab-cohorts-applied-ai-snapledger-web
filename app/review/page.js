import ReviewShell from "@/components/ReviewShell";
import { getNeedsReview } from "@/lib/receipts";

/**
 * Bare /review: on desktop this behaves like the reference's default
 * (list + first item's detail together). On phone width there's no room
 * for both, so this route shows the list only — ReviewShell hides the
 * detail pane via `mobileView="list"`.
 */
export default function ReviewIndex() {
  const queue = getNeedsReview();
  return <ReviewShell activeId={queue[0]?.id} mobileView="list" />;
}
