import type { Metadata } from "next";
import type { Lang } from "./i18n";

export const SITE_URL = "https://www.chuanqipower.com";
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export function pageAlternates(lang: Lang, path = ""): Metadata["alternates"] {
  return {
    canonical: absoluteUrl(`/${lang}${path}`),
    languages: {
      en: absoluteUrl(`/en${path}`),
      zh: absoluteUrl(`/zh${path}`),
      "x-default": absoluteUrl(`/en${path}`),
    },
  };
}
