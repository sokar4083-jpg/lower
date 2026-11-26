"use client";

import { useState } from "react";
import Link from "next/link";
import { NavLink } from "./nav-links";

export const MainNav = () => {
  const { t, lang } = useLanguage();

  const navItems = [
    { href: "/", label: lang === "ar" ? "الرئيسية" : "Home", key: "nav.home" },
    { href: "/about", label: lang === "ar" ? "من نحن" : "About", key: "nav.about" },
    { href: "/services", label: lang === "ar" ? "خدماتنا" : "Services", key: "nav.services" },
    { href: "/team", label: lang === "ar" ? "فريقنا" : "Team", key: "nav.team" },
    { href: "/articles", label: lang === "ar" ? "مقالات" : "Articles", key: "nav.articles" },
    { href: "/contact", label: lang === "ar" ? "اتصل بنا" : "Contact", key: "nav.contact" },
  ];

  return (
    <nav className="
      fixed top-0 left-0 right-0 z-40 rtl:right-auto rtl:left-0
      bg-primary/95 backdrop-blur-sm border-b border-secondary/20
      shadow-sm
    ">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 rtl:pr-6 rtl:pl-6">
          <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm0 0v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm0 0v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h1 className="
            text-2xl font-bold text-primary
            rtl:pr-2 rtl:pl-2
          >
            {lang === "ar" ? "قانوني" : "Legal"}
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:block rtl:hidden rtl:block">
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="
                  block px-4 py-3
                  text-primary/80 text-sm font-medium
                  hover:bg-secondary/10
                  transition-colors
                  rtl:pl-2 rtl:pr-4
                "
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="menu-toggle"
          className="
            md:hidden
            p-2 rounded-lg hover:bg-secondary/10 transition-colors
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};