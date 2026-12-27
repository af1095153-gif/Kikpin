'use client';

export default function OfflineRetryButton() {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#E60023] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#CC001F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      Retry
    </button>
  );
}
