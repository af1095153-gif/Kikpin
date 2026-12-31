import type { Metadata } from 'next';
import OfflineRetryButton from '../../../components/OfflineRetryButton';

export const metadata: Metadata = {
  title: 'You are offline — KikPin',
  description: 'KikPin needs an internet connection to work. Check your connection and try again.',
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0B0E] px-4 py-16 text-[#F4F4F6]">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111114] p-6 text-center sm:p-8">
        <span aria-hidden="true" className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#E60023] text-2xl font-extrabold text-white">K</span>
        <h1 className="mt-5 text-2xl font-bold">You are offline</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          KikPin needs an internet connection to download Pinterest media. Check your connection, then try again.
        </p>
        <OfflineRetryButton />
      </div>
    </main>
  );
}
