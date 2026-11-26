"use client";

import { useLanguage, useIntersectionObserver } from "@/lib/utils";
import { useRef } from "react";
import Link from "next/link";

export const Hero = () => {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 rtl:right-auto rtl:left-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary" />
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Gold Accent Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-48 bg-gradient-to-b from-transparent via-accent to-transparent" />

      <div className="max-w-[1600px] mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div
            className={`
              rtl:pr-8 rtl:pl-0
              ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              transition-all duration-700 ease-out-expo
            `}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-accent/30 mb-8">
              <span className="text-accent text-sm font-medium rtl:pr-1">
                {lang === "ar" ? "مكتب محاماة واستشارات قانونية" : "Law Firm & Legal Consultancy"}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className="
                font-heading text-display-xl text-primary mb-8
                leading-tight tracking-tight
              "
            >
              {lang === "ar"
                ? "العدالة ليست مجرد حق<span className='text-accent'>...</span> بل مسؤولية ندافع عنها"
                : "Justice is not just a right<span className='text-accent'>...</span> but a responsibility we defend"}
            </h1>

            {/* Subtitle */}
            <p className="text-body-lg text-primary/70 mb-10 max-w-lg leading-relaxed">
              {lang === "ar"
                ? "نقدم خدمات قانونية متميزة بحرفية عالية ونزاهة مطلقة، مدعومين بخبرة تمتد لسنوات في الدفاع عن حقوق عملائنا وتحقيق العدالة."
                : "We provide distinguished legal services with high professionalism and absolute integrity, backed by years of experience in defending our clients' rights and achieving justice."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 rtl:space-x-reverse">
              <Link
                href="/contact"
                className="
                  inline-flex items-center justify-center gap-2
                  px-8 py-4 rounded-lg bg-accent text-primary
                  font-medium text-body hover:bg-accent-light
                  transition-all duration-300
                  shadow-elevation-2 hover:shadow-gold-glow
                "
              >
                {lang === "ar" ? "احجز استشارة مجانية" : "Book Free Consultation"}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              <Link
                href="/services"
                className="
                  inline-flex items-center justify-center gap-2
                  px-8 py-4 rounded-lg bg-secondary border border-secondary/50
                  text-primary font-medium text-body
                  hover:bg-primary/90 hover:border-accent/50
                  transition-all duration-300
                "
              >
                {lang === "ar" ? "اكتشف خدماتنا" : "Explore Services"}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap items-center gap-8 text-primary/50 text-sm rtl:space-x-reverse">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{lang === "ar" ? "خبرة 15+ سنة" : "15+ Years Experience"}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{lang === "ar" ? "500+ قضية ناجحة" : "500+ Successful Cases"}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>{lang === "ar" ? "فريق من 12 محامي" : "Team of 12 Lawyers"}</span>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div
            className={`
              relative rtl:pl-8 rtl:pr-0
              ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}
              transition-all duration-700 ease-out-expo delay-200
            `}
          >
            <div className="relative">
              {/* Main Card */}
              <div className="
                relative bg-primary/90 border border-secondary/30
                rounded-2xl p-8 shadow-elevation-4
                backdrop-blur-sm
              ">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-heading-md text-primary font-semibold">
                      {lang === "ar" ? "استشارة قانونية فورية" : "Instant Legal Consultation"}
                    </h3>
                    <p className="text-body-sm text-primary/60">
                      {lang === "ar" ? "احصل على إجابة قانونية دقيقة خلال دقائق" : "Get accurate legal answer within minutes"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <span className="text-body text-primary">
                        {lang === "ar" ? "تقييم القضية" : "Case Evaluation"}
                      </span>
                    </div>
                    <span className="text-accent font-medium">{lang === "ar" ? "مجاني" : "Free"}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <span className="text-body text-primary">
                        {lang === "ar" ? "مراجعة العقود" : "Contract Review"}
                      </span>
                    </div>
                    <span className="text-accent font-medium">{lang === "ar" ? "حسب التعقيد" : "Per Complexity"}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <span className="text-body text-primary">
                        {lang === "ar" ? "تمثيل أمام المحاكم" : "Court Representation"}
                      </span>
                    </div>
                    <span className="text-accent font-medium">{lang === "ar" ? "بأجر متفق عليه" : "Agreed Fee"}</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-accent flex flex-col items-center justify-center p-3 text-center shadow-elevation-4 animate-pulse-soft">
                <span className="text-3xl font-bold text-primary">24/7</span>
                <span className="text-xs font-medium text-primary/80 mt-1">
                  {lang === "ar" ? "دعم مستمر" : "Continuous Support"}
                </span>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-accent/30 rounded-full" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-full" />
              <div className="absolute top-1/2 left-1/2 w-16 h-16 border border-accent/10 rounded-lg transform -translate-x-1/2 -translate-y-1/2 rotate-45" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse-soft">
        <svg className="w-6 h-6 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};