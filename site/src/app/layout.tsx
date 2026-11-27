import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://adamgabriel1.github.io/portfolio-dio"),
  title: {
    default: "Portfólio DIO · Fullstack Engineer & IA Aplicada",
    template: "%s · Portfólio DIO",
  },
  description:
    "Portfólio profissional com 47 projetos práticos da Digital Innovation One — Backend, Frontend, Fullstack, IA, Segurança, DevOps, Grafos e Blockchain. 365+ certificações.",
  keywords: [
    "portfólio",
    "fullstack",
    "Node.js",
    "TypeScript",
    "Java",
    "Neo4j",
    "DIO",
    "Digital Innovation One",
    "Segurança Ofensiva",
    "IA Aplicada",
  ],
  authors: [{ name: "Adam Gabriel" }],
  openGraph: {
    title: "Portfólio DIO · Fullstack Engineer",
    description:
      "47 projetos práticos, 365+ certificações, 11 trilhas temáticas cobrindo Backend, Frontend, IA, Segurança e DevOps.",
    url: "https://dio-portfolio.example.com",
    siteName: "Portfólio DIO",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfólio DIO · Fullstack Engineer",
    description:
      "47 projetos, 365+ certificações, 11 trilhas temáticas — Backend, Frontend, IA, Segurança, DevOps.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${sora.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteHeader />
          <main className="flex-1 flex flex-col">{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
