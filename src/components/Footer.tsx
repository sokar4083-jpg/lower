"use client";

import Link from "next/link";
import { Scale, Mail, Phone, MapPin, Clock, MessageCircle, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "../lib/utils";

export const Footer = () => {
  const { t, lang, direction } = useLanguage();

  // ... rest of component using relative import