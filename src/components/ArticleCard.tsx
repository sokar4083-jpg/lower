"use client";

import { useLanguage } from "@/lib/utils";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { LegalArticle } from "@/data/articles";

export const ArticleCard = ({
  article,
  lang,
  featured = false,
}: {
  article: LegalArticle;
  lang: "ar" | "en";
  featured?: boolean;
}) => {
  const t = (key: string, fallback: string) => {
    const map: Record<string, Record<string, string>> = {
      "articles.title": { ar: "مقالات قانونية", en: "Legal Articles" },
      "articles.subtitle": { ar: "مقالات قانونية مفصلة حول مختلف فروع القانون", en: "Detailed legal articles about various branches of law" },
      "articles.readMore": { ar: "اقرأ المزيد", en: "Read More" },
      "articles.backToBlog": { ar: "العودة إلى المدونة", en: "Back to Blog" },
      "articles.related": { ar: "مقالات ذات صلة", en: "Related Articles" },
      "articles.by": { ar: "بواسطة", en: "By" },
    };
    return map[key]?.[lang] || fallback;
  };

  const formattedDate = new Date(article.date).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const ArrowIcon = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <article className="group relative flex flex-col rounded-2xl overflow-hidden bg-primary/90 border border-secondary/30 hover:border-accent/50 transition-all duration-500">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/30 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
        {featured && (
          <div className="absolute top-4 right-4 rtl:right-4 rtl:left-auto">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-primary text-sm font-medium">
              {lang === "ar" ? "مميز" : "Featured"}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        {/* Category */}
        <span className="text-accent text-sm font-medium mb-2">
          {article.category}
        </span>

        {/* Title */}
        <h3 className="text-heading-md text-primary font-semibold mb-3 group-hover:text-accent transition-colors">
          <Link href={`/articles/${article.id}`} className="hover:text-accent">
            {lang === "ar" ? article.titleAr : article.titleEn}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-body text-primary/70 leading-relaxed mb-6 flex-1">
          {lang === "ar" ? article.excerptAr : article.excerptEn}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-body-sm text-primary/60 mb-6">
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {formattedDate}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {article.readTime} {lang === "ar" ? "دقائق" : "min"}
          </span>
        </div>

        {/* Link */}
        <Link
          href={`/articles/${article.id}`}
          className="
            inline-flex items-center gap-2
            text-accent font-medium text-body
            hover:text-accent-light
            transition-colors duration-300
          "
        >
          {t("articles.readMore", "Read More")}
          <ArrowIcon className="w-5 h-5 rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
};