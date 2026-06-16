import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-4">
        MaturaTrener
      </h1>

      <p className="text-xl text-gray-600 mb-8">
        Sprawdź swój poziom z informatyki i przygotuj plan nauki.
      </p>

<Link
  href="/test"
  className="px-6 py-3 bg-blue-600 text-white rounded-lg"
>
  Rozpocznij test
</Link>
    </main>
  );
}