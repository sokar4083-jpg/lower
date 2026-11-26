"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { NavLink } from "./nav-links";

export const MobileSidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) => {
  const [activeSection, setActiveSection] = useState("");

  return (
    <aside
      className={`
        fixed inset-0 right-0 top-0 bottom-0 bg-primary z-50
        transform transition-transform duration-300
        rtl:transform:translateX(0)
        rtl:-translate-x-full
      `}
    >
      <div className="h-full w-full overflow-y-auto p-6">
        <button
          onClick={() => setIsOpen(false)}
          className="
            absolute top-6 right-6
            w-10 h-10 rounded-full bg-secondary
            flex items-center justify-center
            text-primary/70 hover:bg-primary/90
            transition-colors
          "
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>

        <nav className="space-y-8">
          <NavLink to="/" onClick={() => setActiveSection("home")}>
            الرئيسية
          </NavLink>
          <NavLink to="/about" onClick={() => setActiveSection("about")}>
            من نحن
          </NavLink>
          <NavLink to="/services" onClick={() => setActiveSection("services")}>
            خدماتنا
          </NavLink>
          <NavLink to="/team" onClick={() => setActiveSection("team")}>
            فريقنا
          </NavLink>
          <NavLink to="/articles" onClick={() => setActiveSection("articles")}>
            مقالات
          </NavLink>
          <NavLink to="/contact" onClick={() => setActiveSection("contact")}>
            اتصل بنا
          </NavLink>
        </nav>

        <div className="mt-8 pt-8 border-t border-secondary/20">
          <button
            onClick={() => setIsOpen(false)}
            className="
              w-full text-left text-primary text-sm
              py-3 px-2 hover:bg-secondary/10 transition-colors
            "
            aria-label="Back to website"
          >
            العودة إلى الموقع
          </button>
        </div>
      </div>
    </aside>
  );
};