"use client";

import { useLanguage } from "@/lib/utils";
import { Gavel, Briefcase, Users, Building2, Home, Shield, Scale, FileText, Clock, MessageSquare } from "lucide-react";

export const ServicesSection = () => {
  const { t, lang } = useLanguage();

  const services = [
    {
      id: "criminal",
      icon: Gavel,
      title: lang === "ar" ? "القانون الجنائي" : "Criminal Law",
      description: lang === "ar"
        ? "الدفاع عن المتهمين في جميع مراحل التقاضي، من التحقيقات الأولية إلى الاستئناف أمام محاكم النقض."
        : "Defense of defendants at all stages of litigation, from preliminary investigations to appeals before the Court of Cassation.",
      href: "/services/criminal",
    },
    {
      id: "civil",
      icon: Scale,
      title: lang === "ar" ? "القانون المدني" : "Civil Law",
      description: lang === "ar"
        ? "التقاضي في المسائل المدنية والتجارية، بما في ذلك النزاعات التعاقدية والتعويضات."
        : "Litigation in civil and commercial matters, including contractual disputes and compensation.",
      href: "/services/civil",
    },
    {
      id: "family",
      icon: Users,
      title: lang === "ar" ? "الأحوال الشخصية" : "Family Law",
      description: lang === "ar"
        ? "قضايا الطلاق والنفقة والحضانة والزيارة، مع مراعاة خصوصية العميل وسرية المعلومات."
        : "Divorce, alimony, custody, and visitation cases, with attention to client privacy and confidentiality.",
      href: "/services/family",
    },
    {
      id: "corporate",
      icon: Briefcase,
      title: lang === "ar" ? "قانون الشركات" : "Corporate Law",
      description: lang === "ar"
        ? "تأسيس الشركات، عقود الشركات، حوكمة الشركات، وحل النزاعات التجارية."
        : "Company formation, corporate contracts, corporate governance, and commercial dispute resolution.",
      href: "/services/corporate",
    },
    {
      id: "real-estate",
      icon: Home,
      title: lang === "ar" ? "قانون العقارات" : "Real Estate Law",
      description: lang === "ar"
        ? "التقاضي في النزاعات العقارية، عقود البيع والإيجار، وقضايا التملك."
        : "Litigation in real estate disputes, sale and lease contracts, and ownership cases.",
      href: "/services/real-estate",
    },
    {
      id: "labor",
      icon: Building2,
      title: lang === "ar" ? "قانون العمل" : "Labor Law",
      description: lang === "ar"
        ? "التقاضي في منازعات العمل، إنهاء العقود، والمطالبات التأديبية."
        : "Litigation in labor disputes, contract termination, and disciplinary claims.",
      href: "/services/labor",
    },
    {
      id: "administrative",
      icon: Shield,
      title: lang === "ar" ? "القانون الإداري" : "Administrative Law",
      description: lang === "ar"
        ? "الطعون القضائية ضد قرارات الحكومة، والدعاوى التعويضية ضد أعمال الإدارة."
        : "Judicial challenges to government decisions and compensation claims against administrative acts.",
      href: "/services/administrative",
    },
    {
      id: "contracts",
      icon: FileText,
      title: lang === "ar" ? "صياغة العقود" : "Contract Drafting",
      description: lang === "ar"
        ? "صياغة ومراجعة العقود التجارية والمدنية، مع ضمان حماية مصالح العميل."
        : "Drafting and reviewing commercial and civil contracts, ensuring protection of client interests.",
      href: "/services/contracts",
    },
    {
      id: "litigation",
      icon: Clock,
      title: lang === "ar" ? "التقاضي" : "Litigation",
      description: lang === "ar"
        ? "إدارة جميع مراحل الدعوى القضائية من البداية إلى النهاية."
        : "Management of all stages of litigation from start to finish.",
      href: "/services/litigation",
    },
    {
      id: "consultation",
      icon: MessageSquare,
      title: lang === "ar" ? "الاستشارات القانونية" : "Legal Consultations",
      description: lang === "ar"
        ? "استشارات قانونية مكتوبة وشفوية في جميع فروع القانون."
        : "Written and oral legal consultations in all branches of law.",
      href: "/services/consultations",
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-accent/30 mb-6">
            <span className="text-accent text-sm font-medium rtl:pr-1">
              {lang === "ar" ? "خدماتنا" : "Our Services"}
            </span>
          </div>
          <h2 className="font-heading text-heading-xl text-primary mb-6 leading-tight tracking-tight">
            {lang === "ar"
              ? "حلول قانونية شاملة لكل احتياجاتك<span className='text-accent'>.</span>"
              : "Comprehensive legal solutions for all your needs<span className='text-accent'>.</span>"}
          </h2>
          <p className="text-body-lg text-primary/70 max-w-3xl mx-auto leading-relaxed">
            {lang === "ar"
              ? "نقدم مجموعة واسعة من الخدمات القانونية المتخصصة، مصممة لتلبية احتياجات الأفراد والشركات والمؤسسات، مع التزامنا التام بالجودة والنزاهة."
              : "We offer a wide range of specialized legal services, designed to meet the needs of individuals, companies, and institutions, with our absolute commitment to quality and integrity."}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="
                group relative p-8 rounded-2xl
                bg-primary/90 border border-secondary/30
                hover:border-accent/50 hover:bg-primary/95
                transition-all duration-500
              "
            >
              {/* Icon */}
              <div className="
                w-16 h-16 rounded-2xl bg-accent/10
                flex items-center justify-center mb-6
                group-hover:scale-110 group-hover:bg-accent/20
                transition-all duration-300
              ">
                <service.icon className="w-8 h-8 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-heading-md text-primary font-semibold mb-4">
                {service.title}
              </h3>
              <p className="text-body text-primary/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Link */}
              <a
                href={service.href}
                className="
                  inline-flex items-center gap-2
                  text-accent font-medium text-body
                  hover:text-accent-light
                  transition-colors duration-300
                "
              >
                {lang === "ar" ? "اعرف المزيد" : "Learn More"}
                <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};