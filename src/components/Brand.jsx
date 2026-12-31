import { Link } from "react-router-dom";

function Brand({ admin = false }) {
  return (
    <Link
      className="inline-flex items-center gap-2.5 text-lg font-bold tracking-[-0.5px] text-ink no-underline sm:text-xl"
      to={admin ? "/wannan_path_din_admin_ne/products" : "/"}
      aria-label={admin ? "Auwal Monogram admin home" : "Auwal Monogram home"}
    >
      <span className="grid size-9 place-items-center rounded-full border border-[#b9825f] bg-green font-serif text-[10px] font-bold tracking-[0.08em] text-white">
        AM
      </span>
      <span>Auwal Monogram</span>
    </Link>
  );
}

export default Brand;
