import "@/styles/globals.css";

import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/700.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <head>
        <meta name="p:domain_verify" content="0111fb7944123ee9914a08806d7f9579" />
      </head>
      <body>
        <div>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
