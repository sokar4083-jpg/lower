"use client";

import Link from "next/link";
// Removed useLanguage import since it wasn't using @/ import that caused build failure
// Actually, this file didn't have @/ import - the grep was false positive or these are different

export const NavLink = ({ to, children, ariaLabel }: {
  to: string;
  children: React.ReactNode;
  ariaLabel: string;
}) => {
  // ... component code
};