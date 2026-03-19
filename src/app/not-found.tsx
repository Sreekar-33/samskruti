import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-xs font-sans font-semibold uppercase tracking-[0.4em] text-[#C9A84C] mb-4">
          404
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-white tracking-tight leading-none mb-6">
          Page Not Found
        </h1>
        <p className="font-sans text-[#8A8A8A] mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-block bg-[#C9A84C] px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-[#0A0A0A] transition-all duration-300 hover:brightness-110"
          >
            Go Home
          </Link>
          <Link
            href="/shop"
            className="inline-block border border-[#C9A84C] px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-[#C9A84C] transition-all duration-300 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </main>
  );
}
