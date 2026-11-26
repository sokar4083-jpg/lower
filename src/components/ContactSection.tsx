"use client";

import { useState } from "react";
import { useLanguage, formErrors, smoothScroll } from "@/lib/utils";
import { MapPin, Phone, Mail, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export const ContactSection = () => {
  const { t, lang } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");

  const services = [
    { value: "", label: lang === "ar" ? "اختر الخدمة المطلوبة" : "Select a service" },
    { value: "criminal", label: lang === "ar" ? "القانون الجنائي" : "Criminal Law" },
    { value: "civil", label: lang === "ar" ? "القانون المدني" : "Civil Law" },
    { value: "family", label: lang === "ar" ? "الأحوال الشخصية" : "Family Law" },
    { value: "corporate", label: lang === "ar" ? "قانون الشركات" : "Corporate Law" },
    { value: "real-estate", label: lang === "ar" ? "قانون العقارات" : "Real Estate Law" },
    { value: "labor", label: lang === "ar" ? "قانون العمل" : "Labor Law" },
    { value: "administrative", label: lang === "ar" ? "القانون الإداري" : "Administrative Law" },
    { value: "contracts", label: lang === "ar" ? "صياغة العقود" : "Contract Drafting" },
    { value: "litigation", label: lang === "ar" ? "التقاضي" : "Litigation" },
    { value: "consultation", label: lang === "ar" ? "الاستشارات القانونية" : "Legal Consultations" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus("idle");

    const formData = new FormData(e.currentTarget as HTMLFormElement);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSubmissionStatus("success");
        (e.currentTarget as HTMLFormElement).reset();
      } else {
        setSubmissionStatus("error");
      }
    } catch {
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetStatus = () => setSubmissionStatus("idle");

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-30 rtl:right-auto rtl:left-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-secondary to-primary" />
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-accent/30 mb-4">
                <span className="text-accent text-sm font-medium rtl:pr-1">
                  {lang === "ar" ? "معلومات الاتصال" : "Contact Information"}
                </span>
              </div>
              <h2 className="font-heading text-heading-xl text-primary leading-tight tracking-tight">
                {lang === "ar"
                  ? "اتصل بنا<span className='text-accent'>.</span> نتعامل مع استفساراتك باحترافية<span className='text-accent'>.</span>"
                  : "Contact Us<span className='text-accent'>.</span> We handle your inquiries professionally<span className='text-accent'>.</span>"}
              </h2>
              <p className="text-body-lg text-primary/70 leading-relaxed">
                {lang === "ar"
                  ? "لأي استفسارات قانونية أو لحجز استشارة، يمكنك التواصل معنا عبر الوسائل التالية. نحن مستعدون لمساعدتك في أي وقت."
                  : "For any legal inquiries or to book a consultation, you can contact us through the following channels. We are ready to assist you at any time."}
              </p>
            </div>

            {/* Contact Items */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 rtl:space-x-reverse">
                <MapPin className="w-6 h-6 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-body-sm text-primary/60 mb-1">
                    {lang === "ar" ? "المكتب" : "Office"}
                  </p>
                  <p className="text-primary font-medium">
                    {lang === "ar" ? "القاهرة، مصر - 11511" : "Cairo, Egypt - 11511"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rtl:space-x-reverse">
                <Phone className="w-6 h-6 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-body-sm text-primary/60 mb-1">
                    {lang === "ar" ? "الهاتف" : "Phone"}
                  </p>
                  <a
                    href="tel:+202123456789"
                    className="text-primary font-medium hover:text-accent transition-colors"
                  >
                    +20 2 123456789
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rtl:space-x-reverse">
                <Mail className="w-6 h-6 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-body-sm text-primary/60 mb-1">
                    {lang === "ar" ? "البريد الإلكتروني" : "Email"}
                  </p>
                  <a
                    href="mailto:info@lawfirm-egypt.com"
                    className="text-primary font-medium hover:text-accent transition-colors"
                  >
                    info@lawfirm-egypt.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rtl:space-x-reverse">
                <Clock className="w-6 h-6 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-body-sm text-primary/60 mb-1">
                    {lang === "ar" ? "ساعات العمل" : "Working Hours"}
                  </p>
                  <p className="text-primary font-medium">
                    {lang === "ar" ? "الأحد - الخميس: 9ص - 5م" : "Sun - Thu: 9am - 5pm"}
                  </p>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/202123456789?text=%D8%AA%D8%B9%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D9%82%D8%B5%D9%84%20%D8%A7%D9%84%D8%AA%D8%B1%D8%AC%D8%AA%D9%8A"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-4 rtl:space-x-reverse
                  px-6 py-4 rounded-xl bg-accent text-primary
                  font-medium hover:bg-accent-light
                  transition-all duration-300
                  shadow-elevation-2 hover:shadow-gold-glow
                "
              >
                <svg
                  className="w-6 h-6 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.5 10.5V8a5 5 0 0 0-10 0v2.5m-4 0v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M5 10.5v2.5a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2.5m-4 0h-1m4 0h1" />
                </svg>
                <div>
                  <p className="text-body-sm text-primary/60 mb-1">
                    {lang === "ar" ? "واتساب" : "WhatsApp"}
                  </p>
                  <span className="text-primary font-medium">
                    +20 2 123456789
                  </span>
                </div>
              </a>
            </div>

            {/* Google Maps Placeholder */}
            <div className="
              h-64 rounded-xl
              bg-secondary/50 border border-secondary/30
              flex items-center justify-center
            ">
              <div className="text-center text-primary/50">
                <svg className="w-12 h-12 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-body text-primary/70">
                  {lang === "ar" ? "خريطة جوجل - موقع المكتب" : "Google Maps - Office Location"}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-body text-primary font-medium mb-2 rtl:pr-2">
                  {lang === "ar" ? "الاسم الكامل" : "Full Name"}
                  <span className="text-accent">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  minLength={2}
                  maxLength={100}
                  className="
                    w-full pl-4 pr-10 py-3 rtl:pl-10 rtl:pr-4
                    rounded-xl bg-secondary/50 border border-secondary/30
                    text-primary placeholder:text-primary/50
                    focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                    transition-all duration-300
                  "
                  placeholder={lang === "ar" ? "أدخل اسمك الكامل" : "Enter your full name"}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-body text-primary font-medium mb-2 rtl:pr-2">
                    {lang === "ar" ? "رقم الهاتف" : "Phone Number"}
                    <span className="text-accent">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="
                      w-full pl-4 pr-10 py-3 rtl:pl-10 rtl:pr-4
                      rounded-xl bg-secondary/50 border border-secondary/30
                      text-primary placeholder:text-primary/50
                      focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                      transition-all duration-300
                    "
                    placeholder={lang === "ar" ? "أدخل رقم هاتفك" : "Enter your phone number"}
                  />
                </div>

                <div>
                  <label className="block text-body text-primary font-medium mb-2 rtl:pr-2">
                    {lang === "ar" ? "البريد الإلكتروني" : "Email Address"}
                    <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="
                      w-full pl-4 pr-10 py-3 rtl:pl-10 rtl:pr-4
                      rounded-xl bg-secondary/50 border border-secondary/30
                      text-primary placeholder:text-primary/50
                      focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                      transition-all duration-300
                    "
                    placeholder={lang === "ar" ? "example@example.com" : "example@example.com"}
                  />
                </div>
              </div>

              <div>
                <label className="block text-body text-primary font-medium mb-2 rtl:pr-2">
                  {lang === "ar" ? "الخدمة القانونية المطلوبة" : "Required Legal Service"}
                  <span className="text-accent">*</span>
                </label>
                <select
                  name="service"
                  required
                  className="
                    w-full pl-4 pr-10 py-3 rtl:pl-10 rtl:pr-4
                    rounded-xl bg-secondary/50 border border-secondary/30
                    text-primary placeholder:text-primary/50
                    focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                    transition-all duration-300
                  "
                >
                  {services.map((svc) => (
                    <option key={svc.value} value={svc.value}>
                      {svc.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-body text-primary font-medium mb-2 rtl:pr-2">
                  {lang === "ar" ? "وصف موجز للقضية" : "Brief Case Description"}
                  <span className="text-accent">*</span>
                </label>
                <textarea
                  name="description"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={1000}
                  className="
                    w-full pl-4 pr-10 py-3 rtl:pl-10 rtl:pr-4
                    rounded-xl bg-secondary/50 border border-secondary/30
                    text-primary placeholder:text-primary/50
                    focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20
                    transition-all duration-300
                  "
                  placeholder={lang === "ar" ? "أدخل وصفاً موجزاً لقضيتك" : "Enter a brief description of your case"}
                />
              </div>

              <div className="flex items-start gap-3 rtl:space-x-reverse">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="
                    w-5 h-5 rounded bg-secondary/50 border border-secondary/30
                    text-accent focus:ring-accent
                  "
                />
                <label className="text-body text-primary/80 leading-relaxed cursor-pointer">
                  {lang === "ar"
                    ? "أوافق على <a href='/privacy' className='text-accent hover:text-accent-light'>سياسة الخصوصية</a>"
                    : "I agree to the <a href='/privacy' className='text-accent hover:text-accent-light'>Privacy Policy</a>"}
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  w-full flex items-center justify-center gap-3
                  px-8 py-4 rounded-lg bg-accent text-primary
                  font-medium text-body hover:bg-accent-light
                  disabled:opacity-70 disabled:cursor-not-allowed
                  shadow-elevation-2 hover:shadow-gold-glow
                  transition-all duration-300
                "
              >
                {isSubmitting ? (
                  <span>{lang === "ar" ? "يتم الإرسال..." : "Sending..."}</span>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    {lang === "ar" ? "إرسال الاستفسار" : "Submit Inquiry"}
                  </>
                )}
              </button>
            </form>

            {/* Status Messages */}
            {submissionStatus === "success" && (
              <div className="
                flex items-center gap-3 p-4 rounded-xl
                bg-success/10 border border-success/20
                text-success/90
              ">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span className="text-body font-medium">
                  {lang === "ar" ? "تم إرسال استفسارك بنجاح" : "Your inquiry has been sent successfully"}
                </span>
                <button
                  onClick={resetStatus}
                  className="ml-auto rtl:mr-auto text-primary/60 hover:text-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}

            {submissionStatus === "error" && (
              <div className="
                flex items-center gap-3 p-4 rounded-xl
                bg-error/10 border border-error/20
                text-error/90
              ">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-body font-medium">
                  {lang === "ar" ? "فشل في إرسال الاستفسار، يرجى المحاولة مرة أخرى" : "Failed to send inquiry, please try again"}
                </span>
                <button
                  onClick={resetStatus}
                  className="ml-auto rtl:mr-auto text-primary/60 hover:text-primary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};