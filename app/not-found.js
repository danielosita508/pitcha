import Link from "next/link";
import { Suspense } from "react";

function NotFoundContent() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-6xl font-black text-indigo-600 mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-slate-600 text-sm max-w-md mb-8">
        The pitch or page you are looking for does not exist on Pitcha.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-sm hover:from-emerald-500 hover:to-teal-500 transition"
      >
        Return to Pitch Stage
      </Link>
    </div>
  );
}

export default function NotFound() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <NotFoundContent />
    </Suspense>
  );
}
