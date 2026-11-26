"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/lib/utils";

export const NavLink = ({ to, children, ariaLabel }: {
  to: string;
  children: React.ReactNode;
  ariaLabel: string;
}) => {
  const [isActive, setIsActive] = useState(false);
  const { t, lang } = useLanguage();

  const handleClick = (e: React.MouseEvent) => {
    setIsActive(true);
    setTimeout(() => setIsActive(false), 200);
  };

  return (
    <Link
      href={to}
      className="
        block px-4 py-3
        text-primary/80 text-sm font-medium
        hover:bg-secondary/10
        transition-colors
        rtl:pl-2 rtl:pr-4
        rtl:space-x-2 rtl:space-y-1
      "
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
};