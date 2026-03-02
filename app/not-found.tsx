import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-purple mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-[18px] text-gray-600 mb-8 max-w-md mx-auto leading-[1.75]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="px-8 py-4 rounded-full font-medium bg-purple text-white hover:bg-purple-600 transition-colors inline-block"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
