import ReviewShell from "@/components/ReviewShell";

/**
 * /review/[id]: one item's detail, selected from the queue. On phone width
 * this is the only pane shown (with a back link to /review); on desktop
 * it renders beside the list, same as the bare index.
 */
export default async function ReviewDetail({ params }) {
  const { id } = await params;
  return <ReviewShell activeId={id} mobileView="detail" />;
}
