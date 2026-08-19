import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

/** Wraps a page's content with the nav chrome, highlighting `active`. */
export default function AppShell({ active, children }) {
  return (
    <div className="app-shell">
      <Sidebar active={active} />
      <div className="main-column">{children}</div>
      <MobileNav active={active} />
    </div>
  );
}
