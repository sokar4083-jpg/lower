"use client";

import Link from "next/link";
import { Scale, Mail, Phone, MapPin, Clock, MessageCircle, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "@/lib/utils";

export const Footer = () => {
  const { t, lang, direction } = useLanguage();

  const quickLinks = [
    { href: "/", label: lang === "ar" ? "الرئيسية" : "Home" },
    { href: "/about", label: lang === "ar" ? "من نحن" : "About" },
    { href: "/services", label: lang === "ar" ? "خدماتنا" : "Services" },
    { href: "/team", label: lang === "ar" ? "فريقنا" : "Team" },
    { href: "/articles", label: lang === "ar" ? "مقالات" : "Articles" },
    { href: "/contact", label: lang === "ar" ? "اتصل بنا" : "Contact" },
  ];

  const services = [
    { href: "/services/criminal", label: lang === "ar" ? "القانون الجنائي" : "Criminal Law" },
    { href: "/services/civil", label: lang === "ar" ? "القانون المدني" : "Civil Law" },
    { href: "/services/family", label: lang === "ar" ? "الأحوال الشخصية" : "Family Law" },
    { href: "/services/corporate", label: lang === "ar" ? "قانون الشركات" : "Corporate Law" },
    { href: "/services/real-estate", label: lang === "ar" ? "قانون العقارات" : "Real Estate Law" },
    { href: "/services/labor", label: lang === "ar" ? "قانون العمل" : "Labor Law" },
  ];

  const contactItems = [
    { icon: MapPin, text: lang === "ar" ? "القاهرة، مصر - 11511" : "Cairo, Egypt - 11511" },
    { icon: Phone, text: "+20 2 123456789" },
    { icon: Mail, text: "info@lawfirm-egypt.com" },
    { icon: Clock, text: lang === "ar" ? "الأحد - الخميس: 9ص - 5م" : "Sun - Thu: 9am - 5pm" },
  ];

  const legalLinks = [
    { href: "/privacy", label: lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy" },
    { href: "/terms", label: lang === "ar" ? "شروط الاستخدام" : "Terms of Use" },
    { href: "/disclaimer", label: lang === "ar" ? "إخلاء المسؤولية" : "Legal Disclaimer" },
  ];

  return (
    <footer className="bg-primary border-t border-secondary/20 rtl:right-auto rtl:left-0">
      <div className="max-w-[1600px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                <Scale className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-primary">
                {lang === "ar" ? "قانوني" : "Legal"}
              </h2>
            </div>
            <p className="text-primary/70 mb-6 leading-relaxed rtl:pr-2">
              {lang === "ar"
                ? "مكتب قانوني متميز يقدم خدمات قانونية شاملة في مصر والمنطقة العربية. نلتزم بأعلى معايير الجودة والنزاهة في خدمة عملائنا."
                : "A distinguished law firm providing comprehensive legal services in Egypt and the Arab region. We are committed to the highest standards of quality and integrity in serving our clients."}
            </p>
            <div className="flex items-center gap-4 rtl:space-x-reverse">
              <a
                href="https://wa.me/202123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-primary" />
              </a>
              <a
                href="mailto:info@lawfirm-egypt.com"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                <Mail className="w-5 h-5 text-primary" />
              </a>
              <a
                href="tel:+202123456789"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary font-semibold mb-4">{t("nav.home")} - {lang === "ar" ? "روابط سريعة" : "Quick"}</h3>
            <ul className="space-y-3 rtl:pr-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-primary/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-primary font-semibold mb-4">{lang === "ar" ? "خدماتنا" : "Our Services"}</h3>
            <ul className="space-y-3 rtl:pr-2">
              {services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-primary/70 hover:text-accent transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-primary font-semibold mb-4">{lang === "ar" ? "معلومات الاتصال" : "Contact Info"}</h3>
            <ul className="space-y-4 rtl:pr-2">
              {contactItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-primary/70 text-sm">
                  <item.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-12 pt-8 border-t border-secondary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary/50 text-sm text-center md:text-left">
              {lang === "ar"
                ? "جميع الحقوق محفوظة © 2024 قانوني. مكتب محاماة واستشارات قانونية."
                : "All rights reserved © 2024 Legal. Law Firm & Legal Consultancy."}
            </p>
            <div className="flex items-center gap-6 rtl:space-x-reverse">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-primary/50 hover:text-accent transition-colors text-sm">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};