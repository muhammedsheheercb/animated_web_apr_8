import "./globals.css";
import QueryProvider from "@/providers/QueryProvider";

export const metadata = {
  title: "SPYLT - Freaking Delicious",
  description: "Live life to the fullest with SPYLT: Shatter boredom and embrace your inner kid with every deliciously smooth chug.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
