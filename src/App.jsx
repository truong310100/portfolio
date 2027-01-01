import { useTranslation } from "react-i18next";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PageRails from "./components/PageRails";
import Skills from "./components/Skills";
import Work from "./components/Work";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./i18n/i18n";

function App() {
  const { t } = useTranslation();
  return (
    <ThemeProvider>
      <a href="#experience" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        {t("controls.skip")}
      </a>
      <Header />
      <main className="relative overflow-x-clip">
        <PageRails />
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
