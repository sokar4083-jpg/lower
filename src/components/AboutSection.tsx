"use client";

import { useLanguage, useIntersectionObserver } from "@/lib/utils";
import { useRef } from "react";
import { Scale, Users, Heart, Shield } from "lucide-react";

export const AboutSection = () => {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useIntersectionObserver(ref, { threshold: 0.1 });

  const values = [
    {
      icon: Shield,
      title: lang === "ar" ? "النزاهة" : "Integrity",
      description: lang === "ar"
        ? "نلتزم بأعلى معايير النزاهة والشفافية في جميع تعاملاتنا القانونية، مع الحفاظ على سرية معلومات عملائنا."
        : "We are committed to the highest standards of integrity and transparency in all our legal dealings, while maintaining the confidentiality of our clients' information.",
      rtlText: lang === "ar",
    },
    {
      icon: Users,
      title: lang === "ar" ? "الاحترافية" : "Professionalism",
      description: lang === "ar"
        ? "فريق من المحامين المتخصصين ذوي الخبرة الواسعة في مختلف فروع القانون، ملتزمين بتقديم أفضل الخدمات القانونية."
        : "A team of specialized lawyers with extensive experience in various branches of law, committed to providing the best legal services.",
      rtlText: lang === "ar",
    },
    {
      icon: Heart,
      title: lang === "ar" ? "الاهتمام" : "Care",
      description: lang === "ar"
        ? "نضع مصلحة عملائنا في المقام الأول، ونقدم حلولاً قانونية مخصصة تلبي احتياجات كل حالة على حدة."
        : "We put our clients' interests first, providing customized legal solutions that meet the needs of each case individually.",
      rtlText: lang === "ar",
    },
  ];

  const stats = [
    { value: "500+", label: lang === "ar" ? "قضية ناجحة" : "Successful Cases" },
    { value: "15+", label: lang === "ar" ? "سنة خبرة" : "Years Experience" },
    { value: "12", label: lang === "ar" ? "محامي متخصص" : "Specialized Lawyers" },
    { value: "24/7", label: lang === "ar" ? "دعم متواصل" : "24/7 Support" },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-30 rtl:right-auto rtl:left-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`
            text-center mb-20
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            transition-all duration-700 ease-out-expo
          `}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-accent/30 mb-6">
            <span className="text-accent text-sm font-medium rtl:pr-1">
              {lang === "ar" ? "عن المكتب" : "About Us"}
            </span>
          </div>
          <h2
            id="about-heading"
            className="
              font-heading text-heading-xl text-primary mb-6
              leading-tight tracking-tight
            "
          >
            {lang === "ar"
              ? "خبرة تمتد لعقود<span className='text-accent'>.</span> التزام لا يعرف التوقف<span className='text-accent'>.</span>"
              : "Decades of experience<span className='text-accent'>.</span> Unwavering commitment<span className='text-accent'>.</span>"}
          </h2>
          <p className="text-body-lg text-primary/70 max-w-3xl mx-auto leading-relaxed">
            {lang === "ar"
              ? "نحن مكتب محاماة واستشارات قانونية متخصص في تقديم حلول قانونية شاملة لعملائنا في مصر والمنطقة العربية. نمتلك خبرة واسعة في مختلف فروع القانون، ونلتزم بتقديم خدمات قانونية متميزة تواكب أحدث التطورات التشريعية والقضائية."
              : "We are a law firm and legal consultancy specialized in providing comprehensive legal solutions for our clients in Egypt and the Arab region. We have extensive experience in various branches of law, and we are committed to providing outstanding legal services that keep pace with the latest legislative and judicial developments."}
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 rtl:space-x-reverse">
          {values.map((value, index) => (
            <div
              key={index}
              className={`
                group relative p-8 rounded-2xl
                bg-primary/90 border border-secondary/30
                hover:border-accent/50 transition-all duration-500
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                transition-all duration-700 ease-out-expo
                delay-${index * 200}
              `}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-3xl rtl:rounded-bl-none rtl:rounded-br-3xl" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-heading-md text-primary font-semibold mb-4">
                  {value.title}
                </h3>
                <p className="text-body text-primary/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className={`
            grid grid-cols-2 md:grid-cols-4 gap-8
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            transition-all duration-700 ease-out-expo
          `}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="
                text-center p-6 rounded-xl
                bg-secondary/50 border border-secondary/20
                hover:bg-primary/90 transition-colors duration-300
              "
            >
              <div className="text-display-md text-accent font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-body text-primary/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};