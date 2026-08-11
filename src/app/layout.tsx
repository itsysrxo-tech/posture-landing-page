import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Correcteur de Posture pour Enfants – 149 DH | Livraison au Maroc",
  description:
    "Correcteur de posture pour مكتب القراية قابل للتعديل. تصميم عملي وسهل التركيب. 149 DH مع التوصيل والأداء عند الاستلام في المغرب.",
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Correcteur de Posture pour Enfants – 149 DH | Livraison au Maroc",
    description:
      "دعم مكتب القراية قابل للتعديل. 149 DH مع التوصيل والأداء عند الاستلام.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-white text-[#1a1f3d] font-[Noto_Sans_Arabic]">
        {children}
      </body>
    </html>
  );
}
