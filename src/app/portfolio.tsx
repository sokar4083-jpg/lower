import Metadata from "@/app/(app)/layout";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <section className="p-8 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
          Portfolio
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Our featured projects and case studies.
        </p>
      </section>
    </main>
  );
}