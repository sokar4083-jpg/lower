import Metadata from "@/app/(app)/layout";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <section className="p-8 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
          مرحباً بك في المشروع
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          هذا المشروع تم إنشاؤه باستخدام Next.js 14 و Tailwind CSS
        </p>
      </section>
    </main>
  );
}