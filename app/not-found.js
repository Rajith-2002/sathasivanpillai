import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center bg-[#FAF5EC] px-4 py-20">
      <div className="max-w-md w-full text-center space-y-5 rounded-3xl border border-[#E8DFD5] bg-white p-10 shadow-sm">
        <span className="inline-flex items-center rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
          Page Not Found
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#101B50]">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm text-[#777584] leading-relaxed">
          The product or page you requested may have moved. Browse our main
          collections or return to the RM Sathasivan Pillai homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
          >
            <span>Back to Home</span>
            <ArrowRight className="w-4 h-4 text-[#C7A56B]" />
          </Link>
          <Link
            href="/women"
            className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-5 py-3 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors"
          >
            <span>Browse Collections</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
