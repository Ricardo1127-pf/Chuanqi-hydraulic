"use client";

import { trackInquiryEvent } from "@/lib/inquiry";
import type { Lang } from "@/lib/i18n";

export default function SalesLinks({ lang, email, whatsapp }: { lang: Lang; email: string; whatsapp: string }) {
  return (
    <div className="mb-5 flex flex-wrap gap-4 text-sm font-semibold text-primary">
      <a href={`mailto:${email}`} onClick={() => trackInquiryEvent("email_click", { language: lang })}>{lang === "zh" ? "邮件询价" : "Email Inquiry"}</a>
      <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} onClick={() => trackInquiryEvent("whatsapp_click", { language: lang })}>WhatsApp</a>
    </div>
  );
}
