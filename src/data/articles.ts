export interface LegalArticle {
  id: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  contentAr: string[];
  contentEn: string[];
  category: string;
  author: string;
  date: string;
  readTime: number;
  featured: boolean;
  image: string;
}

export const articles: LegalArticle[] = [
  {
    id: "criminal-defense-process",
    titleAr: "أهمية الدفاع الجنائي في قضايا الجنايات الكبرى",
    titleEn: "The Importance of Criminal Defense in Major Felony Cases",
    excerptAr: "تعرف على آلية الدفاع الجنائي في قضايا الجنايات الكبرى المصرية وكيف يمكن للمحامي حماية حقوق المتهم.",
    excerptEn: "Learn about the criminal defense mechanism in major Egyptian felony cases and how a lawyer can protect defendants' rights.",
    contentAr: [
      "تعتبر قضايا الجنايات الكبرى من أخطر القضايا الجنائية التي يواجهها القانون المصري، حيث تتطلب إجراءات قانونية دقيقة ومحكمة.",
      "في هذه الفئة من القضايا، يلعب الدفاع الجنائي دوراً حاسماً في حماية حقوق المتهمين. يلتزم فريقنا بفهم التعقيدات التشريعية والقضائية في هذه القضايا.",
      "نقدم استشارات قانونية شاملة وتقييماً للقضايا قبل رفعها للمحاكم، مما يضمن حماية أفضل لحقوق عملائنا.",
    ],
    contentEn: [
      "Major felony cases in Egyptian law represent some of the most complex criminal proceedings. The defense plays a crucial role in protecting defendants' rights.",
      "Our firm provides comprehensive legal consultations and case evaluations before litigation proceedings commence, ensuring optimal protection of our clients' interests.",
      "We navigate the intricate legal procedures with precision and expertise, always prioritizing the rights of those accused.",
    ],
    category: "Criminal Law",
    author: "د. سارة أحمد",
    date: "2024-11-15",
    readTime: 8,
    featured: true,
    image: "/images/article-criminal.jpg",
  },
  {
    id: "contract-formation-requirements",
    titleAr: "شروط تكوين العقد التجاري الاحترافي",
    titleEn: "Professional Commercial Contract Formation Requirements",
    excerptAr: "فهم شروط التكوين الصحيح للعقود التجارية بين الشركات.",
    excerptEn: "Understanding the proper formation requirements for commercial contracts between companies.",
    contentAr: [
      "تتطلب عقود التجارة الدولية الشروط المكتوبة والمتوافقة مع نظام التجارة الدولية.",
      "نقدم خدمات صياغة ومراجعة متخصصة للعقود التجارية.",
      "احذروا من الأخطاء الشائعة في عقود التجارة الدولية.",
    ],
    contentEn: [
      "International trade contracts require specific written conditions and compliance with international trade regulations.",
      "We provide specialized drafting and review services for commercial contracts.",
      "Be aware of common mistakes in international trade agreements.",
    ],
    category: "Commercial Law",
    author: "أ. محمد علي",
    date: "2024-10-28",
    readTime: 6,
    featured: false,
    image: "/images/article-contract.jpg",
  },
  {
    id: "labor-dispute-resolution",
    titleAr: "آليات حل النزاعات العمالية في مصر",
    titleEn: "Labor Dispute Resolution Mechanisms in Egypt",
    excerptAr: "كيفية رفع النزاعات العمل عبر آليات التحكيم والتقاضي الإلزامي.",
    excerptEn: "How to file labor disputes through arbitration and mandatory litigation channels.",
    contentAr: [
      "نظراً للتعديلات الأخيرة في قانون العمل المصري، أصبحت آليات حل النزاعات العمالية أكثر تحديداً.",
      "يوفر مكتبنا استشارات قانونية متخصصة في مجال العمل.",
    ],
    contentEn: [
      "Recent amendments to Egyptian labor law have made dispute resolution mechanisms more specific.",
      "Our firm provides specialized legal consultations in labor matters.",
    ],
    category: "Labor Law",
    author: "أ.د. أحمد محمد",
    date: "2024-09-20",
    readTime: 7,
    featured: false,
    image: "/images/article-labor.jpg",
  },
  {
    id: "family-law-protection",
    titleAr: "حماية حقوق الأسر في قضايا الأحوال الشخصية",
    titleEn: "Protecting Family Rights in Personal Status Disputes",
    excerptAr: "استراتيجيات الدفاع في قضايا الطلاق والنفقة والحضانة.",
    excerptEn: "Defense strategies in divorce, alimony, and custody cases.",
    contentAr: [
      "تتطلب قضايا الأحوال الشخصية حماية دقيقة لحقوق جميع الأطراف المعنية.",
      "نقدم دعم قانوني شامل في جميع هذه القضايا.",
    ],
    contentEn: [
      "Personal status cases require careful protection of all parties' rights.",
      "We provide comprehensive legal support in all these matters.",
    ],
    category: "Family Law",
    author: "أ. محمد علي",
    date: "2024-08-12",
    readTime: 9,
    featured: false,
    image: "/images/article-family.jpg",
  },
];

export const getArticlesByCategory = (category: string): LegalArticle[] => {
  if (category === "all") return articles;
  return articles.filter((article) => article.category === category);
};

export const getFeaturedArticles = (): LegalArticle[] => {
  return articles.filter((article) => article.featured);
};

export const getRelatedArticles = (article: LegalArticle, count: number = 3): LegalArticle[] => {
  const articleIndex = articles.findIndex((a) => a.id === article.id);
  const related = [];
  let offset = 1;
  while (related.length < count && offset < articles.length) {
    const relatedArticle = articles[(articleIndex + offset) % articles.length];
    if (relatedArticle.id !== article.id) {
      related.push(relatedArticle);
    }
    offset++;
  }
  return related;
};

export const searchArticles = (query: string): LegalArticle[] => {
  const q = query.toLowerCase();
  return articles.filter(
    (article) =>
      article.titleEn.toLowerCase().includes(q) ||
      article.titleAr.includes(q) ||
      article.excerptEn.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q)
  );
};
