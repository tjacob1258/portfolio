import "@fontsource-variable/atkinson-hyperlegible-next";
import "./globals.css";
import { me } from "../content";

export const metadata = { title: `${me.name}: engineering portfolio`, description: me.intro };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
