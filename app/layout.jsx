import "@fontsource-variable/atkinson-hyperlegible-next";
import "./globals.css";
import { me } from "../content";

const title = `${me.name}: engineering portfolio`;

export const metadata = {
  metadataBase: new URL(me.site),
  title,
  description: me.intro,
  openGraph: { title, description: me.intro, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
