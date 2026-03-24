import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral">
      {/* Temporary Homepage */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-5xl font-bold mb-4">SM Clothing</h1>
        <p className="text-xl text-gray-600 mb-8">
          Modern. Trendy. Premium.
        </p>
        <p className="text-gray-500 mb-8">
          Your premium fashion destination is being built...
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/men"
            className="btn-primary"
          >
            Shop Men
          </Link>
          <Link
            href="/women"
            className="btn-primary"
          >
            Shop Women
          </Link>
        </div>
      </div>
    </div>
  );
}
