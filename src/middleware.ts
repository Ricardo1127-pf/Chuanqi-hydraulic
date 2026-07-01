import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LANGUAGES = ["zh", "en"];

const BOT_UA =
  /bot|googlebot|crawler|spider|robot|crawling|facebookexternalhit|twitterbot|linkedinbot|slurp|baiduspider|360spider|sogou|yisouspider|duckduckbot|bingbot|yandex/i;

function isBot(request: NextRequest): boolean {
  const ua = request.headers.get("user-agent") || "";
  return BOT_UA.test(ua);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip if path starts with a language prefix
  if (LANGUAGES.some((lang) => pathname.startsWith(`/${lang}`))) {
    const response = NextResponse.next();
    const lang = LANGUAGES.find((l) => pathname.startsWith(`/${l}`)) || "en";
    response.headers.set("x-lang", lang);
    return response;
  }

  // Skip static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Detect language from Accept-Language header
  const acceptLang = request.headers.get("accept-language") || "";
  const preferZh = acceptLang.includes("zh");
  const lang = preferZh ? "zh" : "en";

  // For search engine bots: rewrite internally so they see a 200 response
  // instead of a redirect, which Google flags as "page auto-redirects"
  if (isBot(request)) {
    return NextResponse.rewrite(new URL(`/${lang}${pathname}`, request.url));
  }

  return NextResponse.redirect(new URL(`/${lang}${pathname}`, request.url));
}

export const config = {
  matcher: ["/((?!api|_next|images|favicon).*)"],
};
