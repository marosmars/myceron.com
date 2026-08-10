import "@/styles/globals.css";
import { Metadata } from "next";

import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/700.css";

export const metadata: Metadata = {
  title: {
    default: "",
    template: `%s - `,
  },
  description: "",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The site is permanently dark: <html className="dark"> is hardcoded in the
  // root layout and nothing ever toggles it, so there is no theme provider.
  return (
    <div>
      <main className="flex flex-col">{children}</main>
      <footer className="w-full flex items-center justify-center" />
    </div>
  );
}
