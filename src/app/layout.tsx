import { headers } from "next/headers";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ChuanQi Hydraulic - Radial Piston Hydraulic Motors",
    template: "%s | ChuanQi Hydraulic",
  },
  description:
    "ChuanQi Hydraulic manufactures CA, CB, CBP, CBM, MB series low speed high torque radial piston hydraulic motors. Also hydraulic pumps, valves, winches. Factory-direct, global shipping.",
  keywords: [
    "radial piston hydraulic motor",
    "LSHT hydraulic motor",
    "CA hydraulic motor",
    "CB hydraulic motor",
    "CBP hydraulic motor",
    "CBM hydraulic motor",
    "MB Marathon motor",
    "hydraulic winch",
    "hydraulic pump",
    "hydraulic valve",
    "low speed high torque motor",
    "LSHT motor",
    "ChuanQi Hydraulic",
    "China hydraulic motor manufacturer",
  ],
  robots: "index, follow",
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_CODE",
    other: {
      "baidu-site-verification": ["YOUR_BAIDU_CODE"],
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const lang = headersList.get("x-lang") || "en";

  return (
    <html lang={lang}>
      <head>
        <link rel="icon" type="image/png" href="/images/logo.png" />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
