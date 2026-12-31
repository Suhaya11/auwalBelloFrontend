import { useLocation } from "react-router-dom";

function StoreFooter() {
  const location = useLocation();
  const isAdminArea = location.pathname.startsWith("/wannan_path_din_admin_ne");

  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-[#e8e7df] bg-paper px-5 py-5 text-center text-xs text-[#85877d]">
      <span>© 2026 Auwal Monogram</span>
      <span aria-hidden="true">·</span>
      <span>{isAdminArea ? "Thoughtfully managed, made to be worn." : "Wear your mark. Make it yours."}</span>
    </footer>
  );
}

export default StoreFooter;
