import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yue-zi-xing.judaozhong.chatgpt.site"),
  title: "粵字醒｜粵語多音字學習",
  description: "每日 5 分鐘，認清粵語多音字、易錯字和粵拼聲調。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "粵字醒｜一字多音，唔好讀錯。",
    description: "認清粵語多音字、易錯字和粵拼聲調。",
    images: [{ url: "/og.png", width: 2184, height: 941, alt: "粵字醒粵語學習 App" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "粵字醒｜一字多音，唔好讀錯。",
    description: "認清粵語多音字、易錯字和粵拼聲調。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-HK"><body>{children}</body></html>;
}
