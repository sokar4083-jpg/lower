"use client";

import { useState, useEffect, useCallback } from "react";

// Language persistence
const STORAGE_KEY = "law-firm-language";

// Check for saved language preference or system preference
const getSavedLanguage = (): "ar" | "en" => {
  if (typeof window === "undefined") return "ar";

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch (e) {
    // Ignore storage errors
  }

  // Fall back to system preference
  const prefersDark = window?.matchMedia("(prefers-color-scheme: dark)")?.matches;
  // If system language info is available, use it
  const systemLang = navigator.language?.toLowerCase();
  if (systemLang?.startsWith("ar")) return "ar";
  if (systemLang?.startsWith("en")) return "en";

  return "ar"; // Default to Arabic
};

export const Language = {
  AR: "ar",
  EN: "en",
};

// Language utilities
export const useLanguage = (): {
  lang: "ar" | "en";
  t: (key: string) => string;
  direction: "rtl" | "ltr";
  setLanguage: (lang: "ar" | "en") => void;
} => {
  const [lang, setLangState] = useState<"ar" | "en">(() => getSavedLanguage());

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    root.setAttribute("data-lang", lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const translate = useCallback(
    (key: string): string => {
      // Translation keys - will be expanded as we add content
      const translations: Record<string, Record<string, string>> = {
        nav: {
          home: { ar: "الرئيسية", en: "Home" },
          about: { ar: "من نحن", en: "About" },
          services: { ar: "خدماتنا", en: "Services" },
          team: { ar: "فريقنا", en: "Team" },
          articles: { ar: "مقالات", en: "Articles" },
          contact: { ar: "اتصل بنا", en: "Contact" },
        },
        hero: {
          headline: { ar: "العدالة ليست مجرد حق... بل مسؤولية ندافع عنها", en: "Justice is not just a right... but a responsibility we defend" },
          subtitle: { ar: "قانوني متميز باحترافية عالية", en: "Exceptional legal services with professional excellence" },
          cta: { ar: "احجز استشارة", en: "Book a Consultation" },
        },
        about: {
          title: { ar: "عن مكتب المحاماة", en: "About the Law Firm" },
          vision: { ar: "الرؤية", en: "Vision" },
          mission: { ar: "الرسالة", en: "Mission" },
        },
        cta: {
          bookConsultation: { ar: "احجز استشارة", en: "Book Consultation" },
          contactUs: { ar: "اتصل بنا", en: "Contact Us" },
        },
      };

      const keyLang = translations[key];
      if (keyLang && keyLang[lang]) return keyLang[lang];
      return key;
    },
    [lang]
  );

  const direction = useMemo(() => (lang === "ar" ? "rtl" : "ltr"), [lang]);

  return { lang, t: translate, direction, setLanguage: setLangState };
};

// Direction utility
export const useDirection = (): "rtl" | "ltr" => {
  const { lang, direction } = useLanguage();
  return direction;
};

// Truncation with ellipsis for Arabic text
export const truncateText = (
  text: string,
  maxLength: number,
  useEllipsis: boolean = true
): string => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  const truncated = text.substring(0, maxLength);
  return useEllipsis ? truncated + "..." : truncated;
};

// Number formatting with Arabic digits
export const formatArabicNumber = (num: number): string => {
  const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return num.toString().replace(/\d/g, (digit) => arabicDigits[parseInt(digit)]);
};

// Debounce function
export const useDebounce = (value: string, delay: number = 300): string => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
};

// Intersection Observer for animations
export const useIntersectionObserver = (
  ref: React.RefObject<HTMLDivElement>,
  options: IntersectionObserverInit = {}
) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1, ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return isVisible;
};

// Format date for Arabic display
export const formatDateArabic = (date: Date | string | null): string => {
  if (!date) return "";
  const d = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return d.toLocaleDateString("ar-EG", options);
};

// Format currency in Egyptian Pounds
export const formatCurrency = (amount: number): string => {
  return `${amount.toLocaleString("ar-EG")} جنيه`;
};

// Smooth scroll helper
export const smoothScroll = (targetId: string): void => {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// Generate unique ID
export const generateId = (prefix: string = ""): string => {
  const id = Math.random().toString(36).substring(2, 11);
  return prefix ? `${prefix}-${id}` : id;
};

// Deep clone for form state
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

// Wait for element to be ready
export const waitForElement = (
  selector: string,
  timeout: number = 5000
): Promise<HTMLElement | null> => {
  return new Promise((resolve) => {
    const start = Date.now();
    const check = () => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
      } else if (Date.now() - start > timeout) {
        resolve(null);
      } else {
        setTimeout(check, 50);
      }
    };
    check();
  });
};

// Format phone number for display
export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) {
    return `+20 ${digits.substring(1, 4)} ${digits.substring(4, 7)} ${digits.substring(7, 11)}`;
  }
  if (digits.length === 10) {
    return `+20 ${digits.substring(0, 3)} ${digits.substring(3, 6)} ${digits.substring(6, 10)}`;
  }
  return phone;
};

// Arabic text direction override for specific elements
export const applyArabicTextDirection = (element: HTMLElement | null): void => {
  if (!element) return;
  element.style.direction = "rtl";
  element.style.textAlign = "right";
};

// Respect reduced motion preference
export const useReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    const listener = () => setReduced(mq.matches);
    window.addEventListener("change", listener);
    return () => window.removeEventListener("change", listener);
  }, []);

  return reduced;
};

// Get current computed styles
export const getComputedStyleSafe = (
  element: Element,
  property: string
): string => {
  const value = window.getComputedStyle(element).getPropertyValue(property);
  return value.trim();
};

// Mobile menu state
export const useMobileMenu = (): {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
} => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen(!isOpen);

  return { isOpen, open, close, toggle };
};

// Form error messages
export const formErrors = {
  required: (field: string): string =>
    field.includes("ar") ? "هذا الحقل مطلوب" : `This field is required`,
  email: (field: string): string =>
    field.includes("ar") ? "عنوان البريد الإلكتروني غير صالح" : "Invalid email address",
  minLength: (field: string, min: number): string =>
    `${field} يجب أن يكون الحد الأدنى ${min} أحرف`,
  maxLength: (field: string, max: number): string =>
    `${field} الحد الأقصى ${max} أحرف`,
  pattern: (field: string, pattern: string): string => `تنسيق ${field} غير صحيح`,
};

// Loading state manager
export const useLoadingState = (initial: boolean = false): [
  boolean,
  () => void,
  () => void
] => {
  const [isLoading, setIsLoading] = useState(initial);

  const start = () => setIsLoading(true);
  const stop = () => setIsLoading(false);

  return [isLoading, start, stop];
};

// Local storage helpers
export const localStorageService = {
  get: <T>(key: string, defaultValue: T): T => {
    if (typeof window === "undefined") return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  set: <T>(key: string, value: T): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  },
  remove: (key: string): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors
    }
  },
};

// Scroll to top helper
export const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Debounced resize handler
export const useDebouncedResize = (callback: (width: number, height: number) => void, delay: number = 250) => {
  const debounce = useDebounce(
    () => {
      const { innerWidth: width, innerHeight: height } = window;
      callback(width, height);
    },
    delay
  );

  useEffect(() => {
    const handleResize = () => {
      debounce();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
};