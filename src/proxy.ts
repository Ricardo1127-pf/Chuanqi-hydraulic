import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const lang = request.nextUrl.pathname.split("/")[1];
  const requestHeaders = new Headers(request.headers);
  // Forward upstream so RootLayout can render the correct HTML language.
  requestHeaders.set("x-lang", lang === "zh" ? "zh" : "en");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = { matcher: ["/en/:path*", "/zh/:path*"] };
