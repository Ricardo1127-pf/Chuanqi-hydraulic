import { headers } from "next/headers";
import { redirect } from "next/navigation";

const BOT_UA =
  /bot|googlebot|crawler|spider|robot|crawling|baiduspider|360spider|sogou|yisouspider|duckduckbot|bingbot|yandex/i;

export default async function RootPage() {
  const headersList = await headers();
  const ua = headersList.get("user-agent") || "";

  if (!BOT_UA.test(ua)) {
    redirect("/en");
  }

  // Bot: render the English home page directly instead of redirecting
  const { default: HomePage } = await import("./[lang]/page");
  return <HomePage params={Promise.resolve({ lang: "en" })} />;
}
