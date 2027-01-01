import React from "react";
import { useTranslation } from "react-i18next";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Work from "./components/Work";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./i18n/i18n";

function App() {
  const { t } = useTranslation();
  return (
    <ThemeProvider>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        {t("controls.skip")}
      </a>
      <Header />
      <Hero />
      <main className="mx-auto max-w-6xl px-5 md:px-8">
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
