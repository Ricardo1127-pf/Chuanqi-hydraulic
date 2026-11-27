export const inquiryTypes = ["motor", "parts", "distributor"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export function parseInquiryType(value: unknown): InquiryType | undefined {
  return inquiryTypes.find((type) => type === value);
}

export const inquiryLabels = {
  en: { motor: "Request a Quote", parts: "Spare Parts Inquiry", distributor: "Distributor Partnership" },
  zh: { motor: "整机询价", parts: "零部件询价", distributor: "经销商合作" },
};

type EventName = "quote_submit_success" | "whatsapp_click" | "email_click" | "product_view";
export function trackInquiryEvent(event: EventName, data: Record<string, string> = {}) {
  // Connect to analytics only if an approved implementation exposes gtag.
  const analytics = window as Window & { gtag?: (type: "event", name: EventName, parameters: Record<string, string>) => void };
  try { analytics.gtag?.("event", event, data); } catch { /* Tracking must not interrupt an inquiry. */ }
}
