"use client";

import {
  Gavel,
  Scale,
  Users,
  Briefcase,
  Home,
  Building2,
  Shield,
  FileText,
  Clock,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

export interface PracticeArea {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: LucideIcon;
  href: string;
  keywordsAr: string[];
  keywordsEn: string[];
}

export const practiceAreas: PracticeArea[] = [
  {
    id: "criminal",
    titleAr: "القانون الجنائي",
    titleEn: "Criminal Law",
    descriptionAr: "الدفاع عن المتهمين في جميع مراحل التقاضي، من التحقيقات الأولية إلى الاستئناف أمام محاكم النقض. نقدم دفاعاً قوياً ومهنياً يحمي حقوق المتهمين ويضمن محاكمة عادلة.",
    descriptionEn: "Defense of defendants at all stages of litigation, from preliminary investigations to appeals before the Court of Cassation. We provide strong and professional defense that protects defendants' rights and ensures a fair trial.",
    icon: Gavel,
    href: "/services/criminal",
    keywordsAr: ["محامي جنائي", "قضايا جنائية", "دفاع جنائي", "محكمة جنايات"],
    keywordsEn: ["criminal lawyer", "criminal cases", "criminal defense", "felony court"],
  },
  {
    id: "civil",
    titleAr: "القانون المدني",
    titleEn: "Civil Law",
    descriptionAr: "التقاضي في المسائل المدنية والتجارية، بما في ذلك النزاعات التعاقدية والتعويضات والمطالبات المالية. نعمل على حماية حقوق عملائنا وتحقيق أفضل النتائج.",
    descriptionEn: "Litigation in civil and commercial matters, including contractual disputes, compensation, and financial claims. We work to protect our clients' rights and achieve the best outcomes.",
    icon: Scale,
    href: "/services/civil",
    keywordsAr: ["محامي مدني", "قضايا مدنية", "نزاعات تعاقدية", "تعويضات"],
    keywordsEn: ["civil lawyer", "civil cases", "contract disputes", "compensation"],
  },
  {
    id: "family",
    titleAr: "الأحوال الشخصية",
    titleEn: "Family Law",
    descriptionAr: "قضايا الطلاق والنفقة والحضانة والزيارة، مع مراعاة خصوصية العميل وسرية المعلومات. نقدم استشارات قانونية متخصصة في جميع مسائل الأسرة.",
    descriptionEn: "Divorce, alimony, custody, and visitation cases, with attention to client privacy and confidentiality. We provide specialized legal consultations in all family matters.",
    icon: Users,
    href: "/services/family",
    keywordsAr: ["محامي أحوال شخصية", "قضايا طلاق", "حضانة", "نفقة"],
    keywordsEn: ["family lawyer", "divorce cases", "custody", "alimony"],
  },
  {
    id: "corporate",
    titleAr: "قانون الشركات",
    titleEn: "Corporate Law",
    descriptionAr: "تأسيس الشركات، عقود الشركات، حوكمة الشركات، وحل النزاعات التجارية. نقدم استشارات قانونية شاملة للشركات والمؤسسات.",
    descriptionEn: "Company formation, corporate contracts, corporate governance, and commercial dispute resolution. We provide comprehensive legal consultations for companies and institutions.",
    icon: Briefcase,
    href: "/services/corporate",
    keywordsAr: ["محامي شركات", "تأسيس شركات", "عقود شركات", "حوكمة"],
    keywordsEn: ["corporate lawyer", "company formation", "corporate contracts", "governance"],
  },
  {
    id: "real-estate",
    titleAr: "قانون العقارات",
    titleEn: "Real Estate Law",
    descriptionAr: "التقاضي في النزاعات العقارية، عقود البيع والإيجار، وقضايا التملك. نقدم استشارات قانونية متخصصة في جميع المعاملات العقارية.",
    descriptionEn: "Litigation in real estate disputes, sale and lease contracts, and ownership cases. We provide specialized legal consultations in all real estate transactions.",
    icon: Home,
    href: "/services/real-estate",
    keywordsAr: ["محامي عقارات", "نزاعات عقارية", "عقود بيع", "تملك"],
    keywordsEn: ["real estate lawyer", "property disputes", "sale contracts", "ownership"],
  },
  {
    id: "labor",
    titleAr: "قانون العمل",
    titleEn: "Labor Law",
    descriptionAr: "التقاضي في منازعات العمل، إنهاء العقود، والمطالبات التأديبية. ندافع عن حقوق العمال وأصحاب العمل على حد سواء.",
    descriptionEn: "Litigation in labor disputes, contract termination, and disciplinary claims. We defend the rights of workers and employers alike.",
    icon: Building2,
    href: "/services/labor",
    keywordsAr: ["محامي عمل", "منازعات عمل", "إنهاء عقد", "مطالبات تأديبية"],
    keywordsEn: ["labor lawyer", "labor disputes", "contract termination", "disciplinary claims"],
  },
  {
    id: "administrative",
    titleAr: "القانون الإداري",
    titleEn: "Administrative Law",
    descriptionAr: "الطعون القضائية ضد قرارات الحكومة، والدعاوى التعويضية ضد أعمال الإدارة. نقدم استشارات قانونية متخصصة في المنازعات الإدارية.",
    descriptionEn: "Judicial challenges to government decisions and compensation claims against administrative acts. We provide specialized legal consultations in administrative disputes.",
    icon: Shield,
    href: "/services/administrative",
    keywordsAr: ["محامي إداري", "طعون قضائية", "قرارات حكومة", "دعاوى تعويضية"],
    keywordsEn: ["administrative lawyer", "judicial appeals", "government decisions", "compensation claims"],
  },
  {
    id: "contracts",
    titleAr: "صياغة العقود",
    titleEn: "Contract Drafting",
    descriptionAr: "صياغة ومراجعة العقود التجارية والمدنية، مع ضمان حماية مصالح العميل. نقدم خدمات قانونية متكاملة في مجال العقود.",
    descriptionEn: "Drafting and reviewing commercial and civil contracts, ensuring protection of client interests. We provide integrated legal services in the field of contracts.",
    icon: FileText,
    href: "/services/contracts",
    keywordsAr: ["صياغة عقود", "مراجعة عقود", "عقود تجارية", "عقود مدنية"],
    keywordsEn: ["contract drafting", "contract review", "commercial contracts", "civil contracts"],
  },
  {
    id: "litigation",
    titleAr: "التقاضي",
    titleEn: "Litigation",
    descriptionAr: "إدارة جميع مراحل الدعوى القضائية من البداية إلى النهاية. نقدم خدمات قانونية شاملة في التقاضي المدني والتجاري والجنائي.",
    descriptionEn: "Management of all stages of litigation from start to finish. We provide comprehensive legal services in civil, commercial, and criminal litigation.",
    icon: Clock,
    href: "/services/litigation",
    keywordsAr: ["تقاضي", "دعاوى قضائية", "محاكم", "استئناف"],
    keywordsEn: ["litigation", "lawsuits", "courts", "appeals"],
  },
  {
    id: "consultations",
    titleAr: "الاستشارات القانونية",
    titleEn: "Legal Consultations",
    descriptionAr: "استشارات قانونية مكتوبة وشفوية في جميع فروع القانون. نقدم استشارات قانونية دقيقة ومهنية لعملائنا.",
    descriptionEn: "Written and oral legal consultations in all branches of law. We provide accurate and professional legal consultations to our clients.",
    icon: MessageSquare,
    href: "/services/consultations",
    keywordsAr: ["استشارات قانونية", "استشارة قانونية", "رأي قانوني", "مشورة قانونية"],
    keywordsEn: ["legal consultations", "legal consultation", "legal opinion", "legal advice"],
  },
];