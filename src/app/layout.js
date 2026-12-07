import { Geist, Geist_Mono, Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "./_Navbar/Page";
import SplashScreen from "../components/SplashScreen";
import FigmaCursor from "../components/FigmaCursor";
import MobileTouchPing from "../components/MobileTouchPing";
import { AppProvider } from "../context/AppContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Mohamed Bahaa | محمد بهاء",
  description: "Mohamed Bahaa - UI/UX Designer & Front-End Developer Portfolio",
};

const initPrefsScript = `
  (function () {
    try {
      var l = localStorage.getItem('portfolio_lang');
      var th = localStorage.getItem('portfolio_theme');
      var lang = (l === 'en' || l === 'ar') ? l : 'ar';
      var theme = (th === 'light' || th === 'dark') ? th : 'dark';
      var root = document.documentElement;
      root.lang = lang;
      root.dir = lang === 'ar' ? 'rtl' : 'ltr';
      if (theme === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className="dark overflow-x-hidden max-w-full"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPrefsScript }} />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} antialiased pb-24 md:pb-0 bg-[#F4F7FB] text-slate-900 dark:bg-[#020618] dark:text-white transition-colors duration-300 overflow-x-hidden max-w-full`}
      >
        <AppProvider>
          <FigmaCursor />
          <MobileTouchPing />
          <SplashScreen />
          <Navbar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
