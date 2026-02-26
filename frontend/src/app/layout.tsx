import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "LSVA Architecture",
  description: "Architecture as thought, not commodity",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <script
  dangerouslySetInnerHTML={{
    __html: `
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
    `,
  }}
/>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
