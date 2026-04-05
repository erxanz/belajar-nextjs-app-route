// import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Judul */}
        <h1 className="text-3xl font-bold mb-8">Halaman Home</h1>

        {/* Deskripsi */}
        <p className="mb-10">
          Ini adalah contoh navigasi sederhana menggunakan Next.js Link
        </p>

        {/* Menu Navigasi */}
        <div className="space-y-4">
          <Link
            href="/about"
            className="block p-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200">
            <span className="font-medium">Ke Halaman About</span>
          </Link>

          <Link
            href="/products"
            className="block p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-200">
            <span className="font-medium">Ke Halaman Products</span>
          </Link>
        </div>

        {/* Keterangan */}
        <p className="mt-10 text-sm">
          Klik link di atas untuk navigasi antar halaman
        </p>
      </div>
    </div>
  );
}

