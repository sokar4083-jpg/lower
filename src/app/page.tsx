import { MainLayout } from "../components/MainLayout";
import { Hero } from "../components/Hero";
import { ServicesSection } from "../components/ServicesSection";
import { AboutSection } from "../components/AboutSection";
import { TeamSection } from "../components/TeamSection";
import { ArticlesSection } from "../components/ArticlesSection";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <MainLayout>
      <section className="relative">
        <Hero />

        {/* Practice Areas Preview */}
        <div className="mt-24 rtl:mt-0">
          <h2 className="text-heading-lg text-primary text-center mb-12 rtl:mt-0">
            {lang === "ar" ? "اختصاصاتنا الأساسية" : "Our Key Practice Areas"}
          </h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="p-6 rounded-2xl bg-primary/90 border border-secondary/30 hover:border-accent/50 transition-colors">
              <svg className="w-6 h-6 text-accent mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm0 0v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
              <h3 className="text-primary font-medium mb-3">
                {lang === "ar" ? "القانون الجنائي" : "Criminal Law"}
              </h3>
              <p className="text-primary/70 text-sm leading-relaxed">
                دفاع جنائي شامل في جميع القضايا
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-primary/90 border border-secondary/30 hover:border-accent/50 transition-colors">
              <svg className="w-6 h-6 text-accent mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253a4.75 4.75 0 0 1 0 9.501M12 10.75a4.25 4.25 0 1 0 0-8.5 4.75 4.75 0 0 1 0 9.501M9.5 15.75h5v-2.25H9.5v2.25zm5 0h5v-2.25a2.25 2.25 0 0 0-2.25-2.25H14.75v2.25zm0 6h5v-2.25a2.25 2.25 0 0 0-2.25-2.25H14.75v2.25z" />
              </svg>
              <h3 className="text-primary font-medium mb-3">
                {lang === "ar" ? "قانون الشركات" : "Corporate Law"}
              </h3>
              <p className="text-primary/70 text-sm leading-relaxed">
                تأسيس الشركات وحماية الملكية الفكرية
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-primary/90 border border-secondary/30 hover:border-accent/50 transition-colors">
              <svg className="w-6 h-6 text-accent mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h3 className="text-primary font-medium mb-3">
                {lang === "ar" ? "الأحوال الشخصية" : "Family Law"}
              </h3>
              <p className="text-primary/70 text-sm leading-relaxed">
                قضايا الطلاق والنفقة والحضانة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section at Bottom */}
      <ArticlesSection />
    </MainLayout>
  );
}