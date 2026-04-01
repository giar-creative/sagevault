import { useState, useEffect } from "react";
import { AboutUsSubsection } from "./sections/AboutUsSubsection";
import { FeaturesSubsection } from "./sections/FeaturesSubsection";
import { FooterSubsection } from "./sections/FooterSubsection";
import { HeroSectionSubsection } from "./sections/HeroSectionSubsection";
import { HowItWorksSubsection } from "./sections/HowItWorksSubsection";
import { TestimonialSectionsSubsection } from "./sections/TestimonialSectionsSubsection";
import companiesImg from "@/figma images/companies.png";
import iphone13ProImg from "@/figma images/iPhone 13 Pro.png";
import downloadAppImg from "@/figma images/download app.png";

export const SagevaultLight = (): JSX.Element => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="flex flex-col items-start w-full bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
      {/* Hero Section */}
      <HeroSectionSubsection onThemeToggle={toggleTheme} isDark={isDark} />

      {/* Trusted Companies Banner */}
      <section className="flex items-center justify-center w-full bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
        <div className="flex flex-col items-center justify-center gap-8 px-[15px] py-[55px] w-full bg-white dark:bg-transparent">
          <div className="flex flex-col items-center gap-5 w-full">
            <p className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-[#0d0d0d] dark:text-white text-2xl tracking-[0] leading-8 whitespace-nowrap transition-colors duration-300">
              Trusted by over 1222 companies
            </p>
            <img src={companiesImg} className="w-full max-w-[1440px]" alt="Companies" />
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <AboutUsSubsection />

      {/* Features Section */}
      <FeaturesSubsection />

      {/* How It Works Section */}
      <HowItWorksSubsection />

      {/* Testimonials Section */}
      <TestimonialSectionsSubsection />

      {/* CTA / App Download Section */}
      <section className="relative w-full bg-[#3328bf] overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 px-6 sm:px-10 lg:px-16 py-14 lg:py-20 max-w-[1440px] mx-auto">
          {/* Text + download buttons */}
          <div className="flex flex-col items-start gap-8 flex-1 max-w-xl">
            <h2 className="font-bold text-white text-3xl sm:text-4xl lg:text-[52px] leading-tight lg:leading-[56px]">
              One Solution for All Your Cross-Border Payments
            </h2>
            <img src={downloadAppImg} alt="Download App" className="w-full max-w-[340px] sm:max-w-[400px]" />
          </div>

          {/* Phone image */}
          <div className="flex-shrink-0 flex items-end justify-center lg:justify-end">
            <img
              src={iphone13ProImg}
              className="w-[220px] sm:w-[280px] lg:w-[380px] object-contain"
              alt="SageVault on iPhone"
            />
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <FooterSubsection />
    </div>
  );
};
