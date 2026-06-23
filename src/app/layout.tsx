import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shakti Sweets - Premium Authentic Bengali Sweets & Fast Food in Midnapore",
  description: "Located at Bhim Chawk, Jagannath Mandir Road, Midnapore, West Bengal, Shakti Sweets crafts authentic Bengali sweets, traditional mithai, and delicious Indian street food. Taste our signature spongy Rasgullas, Sandesh, and crispy Masala Dosas.",
  keywords: ["Shakti Sweets", "Midnapore sweets", "Medinipur sweets", "Bengali sweets Midnapore", "Indian Fast Food", "Dosa Midnapore", "Rasgulla", "Mithai shop Medinipur"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('shakti_sweets_theme');
                  var systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && systemPrefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

