"use client";

import { useLanguage, useDebounce, useState } from "@/lib/utils";
import { ArticleCard } from "./ArticleCard";
import { Search, Scale, Users, Briefcase, Home, Building2, Shield, FileText, Clock, MessageSquare, Gavel } from "lucide-react";
import { articles, getFeaturedArticles } from "@/data/articles";

export const ArticlesSection = () => {
  const { t, lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 300);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: lang === "ar" ? "الكل" : "All" },
    { id: "Criminal Law", label: lang === "ar" ? "القانون الجنائي" : "Criminal Law" },
    { id: "Civil Law", label: lang === "ar" ? "القانون المدني" : "Civil Law" },
    { id: "Family Law", label: lang === "ar" ? "الأحوال الشخصية" : "Family Law" },
    { id: "Corporate Law", label: lang === "ar" ? "قانون الشركات" : "Corporate Law" },
    { id: "Real Estate Law", label: lang === "ar" ? "قانون العقارات" : "Real Estate Law" },
    { id: "Labor Law", label: lang === "ar" ? "قانون العمل" : "Labor Law" },
  ];

  const filteredArticles = articles
    .filter((article) => {
      if (selectedCategory !== "all" && article.category !== selectedCategory) return false;
      if (!debouncedQuery) return true;
      const q = debouncedQuery.toLowerCase();
      return (
        article.titleEn.toLowerCase().includes(q) ||
        article.titleAr.includes(q) ||
        article.excerptEn.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-accent/30 mb-6">
            <span className="text-accent text-sm font-medium rtl:pr-1">
              {lang === "ar" ? "مقالات قانونية" : "Legal Articles"}
            </span>
          </div>
          <h2 className="font-heading text-heading-xl text-primary mb-6 leading-tight tracking-tight">
            {lang === "ar"
              ? "مقالات قانونية متخصصة<span className='text-accent'>.</span> معرفة تمكنك من اتخاذ قرارات مستنيرة<span className='text-accent'>.</span>"
              : "Specialized legal articles<span className='text-accent'>.</span> Knowledge that empowers informed decisions<span className='text-accent'>.</span>"}
          </h2>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50 rtl:left-auto rtl:right-4" />
            <input
              type="search"
              placeholder={lang === "ar" ? "ابحث في المقالات..." : "Search articles..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                w-full pl-12 pr-4 py-3 rtl:pl-4 rtl:pr-12
                rounded-xl bg-secondary/50 border border-secondary/30
                text-primary placeholder:text-primary/50
                focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                transition-all duration-300
              "
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="
              px-4 py-3 rounded-xl bg-secondary/50 border border-secondary/30
              text-primary focus:outline-none focus:border-accent/50
              focus:ring-2 focus:ring-accent/20
              transition-all duration-300
              rtl:pr-4 rtl:pl-4
            "
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Featured Article */}
        <div className="mb-12">
          <h3 className="text-heading-md text-primary mb-8">
            {lang === "ar" ? "مقال مميز" : "Featured Article"}
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {getFeaturedArticles().map((article, index) => (
              <ArticleCard key={article.id} article={article} lang={lang} featured={true} />
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mb-12">
          <h3 className="text-heading-md text-primary mb-8">
            {lang === "ar" ? "جميع المقالات" : "All Articles"}
          </h3>

          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles
                .filter((a) => !a.featured)
                .map((article) => (
                  <ArticleCard key={article.id} article={article} lang={lang} />
                ))}
            </div>
          ) : (
            <div className="text-center py-16 text-primary/70">
              <p>
                {lang === "ar"
                  ? "لا توجد مقالات مطابقة للبحث"
                  : "No articles match your search"}
              </p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-body text-primary/70 mb-6">
            {lang === "ar"
              ? "هل تحتاج إلى استشارة قانونية متخصصة؟"
              : "Need specialized legal consultation?"}
          </p>
          <a
            href="/contact"
            className="
              inline-flex items-center gap-2
              px-8 py-4 rounded-lg bg-accent text-primary
              font-medium text-body hover:bg-accent-light
              transition-all duration-300
              shadow-elevation-2 hover:shadow-gold-glow
            "
          >
            {lang === "ar" ? "احجز استشارة" : "Book Consultation"}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};