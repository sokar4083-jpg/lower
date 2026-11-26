"use client";

import { useLanguage } from "@/lib/utils";
import { Users, Award, Star, Quote } from "lucide-react";

export const TeamSection = () => {
  const { t, lang } = useLanguage();

  const teamMembers = [
    {
      name: lang === "ar" ? "أ.د. أحمد محمد" : "Prof. Ahmed Mohamed",
      title: lang === "ar" ? "الشريك المؤسس" : "Founding Partner",
      specialty: lang === "ar" ? "القانون الجنائي" : "Criminal Law",
      experience: "20+",
      photo: "/images/team-ahmed.jpg",
      bio: lang === "ar"
        ? "خبير قانوني في القانون الجنائي مع خبرة تمتد لأكثر من 20 عامًا في الدفاع أمام المحاكم المصرية."
        : "Legal expert in criminal law with over 20 years of experience in defense before Egyptian courts.",
    },
    {
      name: lang === "ar" ? "د. سارة أحمد" : "Dr. Sara Ahmed",
      title: lang === "ar" ? "شريك إداري" : "Managing Partner",
      specialty: lang === "ar" ? "قانون الشركات" : "Corporate Law",
      experience: "15+",
      photo: "/images/team-sara.jpg",
      bio: lang === "ar"
        ? "متخصصة في قانون الشركات والتجارة الدولية، حاصلة على درجة الدكتوراه من جامعة القاهرة."
        : "Specialist in corporate and international trade law, holding a PhD from Cairo University.",
    },
    {
      name: lang === "ar" ? "أ. محمد علي" : "Mohamed Ali",
      title: lang === "ar" ? "شريك" : "Partner",
      specialty: lang === "ar" ? "الأحوال الشخصية" : "Family Law",
      experience: "12+",
      photo: "/images/team-mohamed.jpg",
      bio: lang === "ar"
        ? "محامٍ متخصص في قضايا الأحوال الشخصية مع سجل حافل في حل النزاعات الأسرية بود."
        : "Lawyer specializing in personal status cases with a distinguished track record in resolving family disputes amicably.",
    },
  ];

  const testimonials = [
    {
      quote: lang === "ar"
        ? "فريق محترف للغاية ومحترم، تعاملوا مع قضيتي بأقصى درجات المهنية والسرية. أنصح بهم بشدة."
        : "An extremely professional and respectful team, they handled my case with the utmost professionalism and confidentiality. I highly recommend them.",
      author: lang === "ar" ? "أحمد محمود" : "Ahmed Mahmoud",
      role: lang === "ar" ? "عميل سابق" : "Former Client",
    },
    {
      quote: lang === "ar"
        ? "خدمات قانونية ممتازة، محامون متخصصون في كل فرع من فروع القانون. تجربة تستحق الثقة."
        : "Excellent legal services, specialized lawyers in every branch of law. A trustworthy experience.",
      author: lang === "ar" ? "فاطمة علي" : "Fatima Ali",
      role: lang === "ar" ? "صاحبة أعمال" : "Business Owner",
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
              {lang === "ar" ? "فريقنا" : "Our Team"}
            </span>
          </div>
          <h2 className="font-heading text-heading-xl text-primary mb-6 leading-tight tracking-tight">
            {lang === "ar"
              ? "محامون متميزون<span className='text-accent'>.</span> خبرة تجمعها النزاهة<span className='text-accent'>.</span>"
              : "Distinguished lawyers<span className='text-accent'>.</span> Experience united by integrity<span className='text-accent'>.</span>"}
          </h2>
          <p className="text-body-lg text-primary/70 max-w-3xl mx-auto leading-relaxed">
            {lang === "ar"
              ? "فريق من المحامين المتخصصين ذوي الخبرة الواسعة، ملتزمين بتقديم أفضل الخدمات القانونية لعملائنا."
              : "A team of specialized lawyers with extensive experience, committed to providing the best legal services for our clients."}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="
                group relative overflow-hidden rounded-2xl
                bg-primary/90 border border-secondary/30
                hover:border-accent/50
                transition-all duration-500
              "
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/30 transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                {/* Placeholder for photo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Users className="w-20 h-20 text-accent/20" />
                </div>
              </div>

              {/* Content */}
              <div className="relative p-8">
                <h3 className="text-heading-md text-primary font-semibold mb-2">
                  {member.name}
                </h3>
                <p className="text-accent text-body mb-4">
                  {member.title}
                </p>
                <p className="text-primary/70 text-body-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between pt-6 border-t border-secondary/20">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" />
                    <span className="text-body-sm text-primary/70">
                      {lang === "ar" ? "خبرة" : "Experience"}: {member.experience}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-accent" />
                    <span className="text-body-sm text-primary/70">
                      {member.specialty}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-heading-lg text-primary text-center mb-12">
            {lang === "ar" ? "ماذا يقول عملاؤنا؟" : "What Our Clients Say?"}
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="
                  p-8 rounded-2xl
                  bg-secondary/50 border border-secondary/30
                  hover:bg-primary/90 hover:border-accent/30
                  transition-all duration-500
                "
              >
                <Quote className="w-10 h-10 text-accent/30 mb-6" />
                <blockquote className="text-body text-primary/80 leading-relaxed mb-6 italic">
                  {testimonial.quote}
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-accent font-semibold">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-body text-primary font-medium">
                      {testimonial.author}
                    </p>
                    <p className="text-body-sm text-primary/60">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};