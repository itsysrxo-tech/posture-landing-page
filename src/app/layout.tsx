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
        {/* Facebook Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '3028378774031175');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img height="1" width="1" style={{display:'none'}}
            src="https://www.facebook.com/tr?id=3028378774031175&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body className="antialiased bg-white text-[#1a1f3d] font-[Noto_Sans_Arabic]">
        {children}
      </body>
    </html>
  );
}
