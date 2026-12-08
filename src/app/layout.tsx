import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Providers } from "@/components/providers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Header } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { Toaster } from "@/components/toast";
import { OrganizationSchema, WebApplicationSchema } from "@/components/schema";
import { InstallPrompt } from "@/components/install-prompt";
import { CanonicalLink } from "@/components/canonical-link";

export function generateMetadata(): Metadata {
  const pathname = headers().get("x-pathname") || "/";

  return {
    title: { default: "SUB2SUB — Free creator discovery directory", template: "%s · SUB2SUB" },
    description:
      "Discover YouTube creators and share your channel or videos in a free directory. Listings never guarantee views, subscribers, or other engagement.",
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sub2sub.com"),
    alternates: { canonical: pathname },
    icons: {
      icon: [{ url: "/favicon.ico", sizes: "64x64 32x32 24x24 16x16", type: "image/x-icon" }],
      apple: [{ url: "/icon.svg", sizes: "512x512", type: "image/svg+xml" }],
    },
    manifest: "/manifest.json",
    openGraph: {
      title: "SUB2SUB",
      description: "Free creator and video discovery directory.",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: "SUB2SUB", description: "Free creator and video discovery directory." },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const ytChannel = session?.user?.id
    ? await prisma.youTubeChannel.findUnique({ where: { userId: session.user.id } })
    : null;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WKTEF4V9');`}
        </Script>
      </head>
      <body className="min-h-screen antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WKTEF4V9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Providers>
          <OrganizationSchema />
          <WebApplicationSchema />
          <div className="mx-auto max-w-[1600px]">
            {session?.user && (
              <Header
                user={{
                  id: session.user.id,
                  name: session.user.name ?? null,
                  email: session.user.email ?? null,
                  image: session.user.image ?? null,
                  role: session.user.role,
                }}
                youtube={ytChannel ? { id: ytChannel.id, title: ytChannel.title, handle: ytChannel.handle, thumbnailUrl: ytChannel.thumbnailUrl } : null}
              />
            )}
            <main className="px-3 sm:px-5 pb-24 md:pb-8 pt-4">{children}</main>
            {session?.user && <BottomNav />}
            <Toaster />
            <InstallPrompt />
            <CanonicalLink />
            <Analytics />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  if ('serviceWorker' in navigator) {
                    window.addEventListener('load', function() {
                      navigator.serviceWorker.register('/sw.js').catch(function(err) {
                        console.log('SW registration failed:', err);
                      });
                    });
                  }
                `,
              }}
            />
          </div>
        </Providers>
      </body>
    </html>
  );
}
