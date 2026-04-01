import { ArrowRightIcon, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import phoneFrameImg from "@/figma images/phone frame.png";

const navLinks = [
  { label: "Home" },
  { label: "About" },
  { label: "Features" },
  { label: "How it Works" },
  { label: "Testimonial" },
];

interface HeroSectionSubsectionProps {
  onThemeToggle?: () => void;
  isDark?: boolean;
}

export const HeroSectionSubsection = ({ onThemeToggle, isDark }: HeroSectionSubsectionProps): JSX.Element => {
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, navigate] = useLocation();

  return (
    <div className="relative w-full bg-white dark:bg-[#0d0d1a] py-6 px-4 md:px-6 transition-colors duration-300">
      <div className="relative w-full bg-[#6600ff0d] dark:bg-[#6600ff08] rounded-[32px] overflow-hidden min-h-[600px] md:min-h-[820px]">
        {/* Decorative blurred gradient orbs — hidden on mobile for perf */}
        <div className="hidden md:block top-[181px] left-[765px] w-[611px] h-[380px] bg-[#8338ec26] rounded-[305.51px/189.79px] absolute rotate-[142.78deg] blur-[50px] pointer-events-none" />
        <div className="hidden md:block top-[345px] left-[753px] w-[637px] h-[379px] bg-[#3a86ff26] rounded-[318.37px/189.45px] absolute rotate-[142.78deg] blur-[50px] pointer-events-none" />
        <div className="hidden md:block top-[547px] left-[761px] w-[626px] h-[372px] bg-[#00c9a726] rounded-[313.05px/185.97px] absolute rotate-[142.78deg] blur-[50px] pointer-events-none" />

        {/* Phone mockup — right side, desktop only */}
        <div className="hidden lg:flex absolute top-[100px] right-[80px] items-start justify-center pointer-events-none">
          <img
            src={phoneFrameImg}
            alt="Phone frame"
            className="w-[300px] h-[580px] object-contain"
          />
        </div>

        {/* Navigation bar */}
        <div className="relative z-20 flex items-center justify-between px-4 md:px-8 pt-6 pb-0">
          {/* Desktop nav — centered pill */}
          <nav className="hidden md:inline-flex items-center gap-6 lg:gap-10 mx-auto px-6 py-3.5 bg-[#ffffffa6] dark:bg-[#1a1a2e99] rounded-[999px] border border-[#e3e3e380] dark:border-[#ffffff20] shadow-[0px_0px_4px_#0000001a] backdrop-blur-[30px] transition-colors duration-300">
            {/* Logo */}
            <div className="inline-flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xs">S</span>
              </div>
              <span className="text-[#181817] dark:text-white text-xl font-bold tracking-tight whitespace-nowrap transition-colors duration-300">
                SageVault
              </span>
            </div>

            {/* Nav links */}
            <div className="flex items-center gap-5">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => setActiveNav(link.label)}
                  className={`font-medium text-sm whitespace-nowrap bg-transparent border-none cursor-pointer transition-colors duration-200 ${
                    activeNav === link.label
                      ? "text-[#3328bf]"
                      : "text-[#43454a] dark:text-[#aaaaaa] hover:text-[#3328bf]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Auth buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={onThemeToggle}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-[#ffffff20] text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-[#ffffff30] transition-all duration-200"
                aria-label="Toggle dark mode"
              >
                {isDark ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>
              <button
                onClick={() => navigate("/login")}
                className="font-medium text-[#3328bf] dark:text-[#7c6ef5] text-sm whitespace-nowrap bg-transparent border-none cursor-pointer hover:opacity-80 transition-opacity"
              >
                Login
              </button>
              <Button
                onClick={() => navigate("/signup")}
                className="h-auto px-5 py-2 bg-[#3328bf] rounded-full font-semibold text-white text-sm hover:bg-[#2a20a8] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Sign Up
              </Button>
            </div>
          </nav>

          {/* Mobile nav */}
          <div className="flex md:hidden items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xs">S</span>
              </div>
              <span className="text-[#181817] dark:text-white text-lg font-bold tracking-tight">SageVault</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onThemeToggle}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-[#ffffff20] text-gray-600 dark:text-white transition-all"
                aria-label="Toggle dark mode"
              >
                {isDark ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen((p) => !p)}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-[#ffffff20] text-gray-700 dark:text-white"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[72px] left-4 right-4 z-30 bg-white dark:bg-[#1a1a2e] rounded-2xl border border-gray-200 dark:border-[#ffffff20] shadow-xl p-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => { setActiveNav(link.label); setMobileMenuOpen(false); }}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === link.label
                    ? "bg-[#3328bf10] text-[#3328bf]"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#ffffff08]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="flex gap-3 mt-2 pt-2 border-t border-gray-100 dark:border-[#ffffff10]">
              <button
                onClick={() => { navigate("/login"); setMobileMenuOpen(false); }}
                className="flex-1 py-2.5 rounded-xl border border-[#3328bf] text-[#3328bf] font-semibold text-sm"
              >
                Login
              </button>
              <Button
                onClick={() => { navigate("/signup"); setMobileMenuOpen(false); }}
                className="flex-1 py-2.5 bg-[#3328bf] rounded-xl font-semibold text-white text-sm hover:bg-[#2a20a8] transition-all"
              >
                Sign Up
              </Button>
            </div>
          </div>
        )}

        {/* Hero content */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-start gap-8 px-6 md:px-16 lg:px-24 pt-12 md:pt-16 pb-12 lg:pb-0 lg:max-w-[55%]">
          <div className="flex flex-col items-start gap-7 w-full">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 pl-2 pr-5 py-1.5 bg-neutral-50 dark:bg-[#1a1a2e] rounded-full border border-[#d4d4d4a3] dark:border-[#ffffff20]">
              <div className="inline-flex items-center justify-center gap-2 p-2 bg-black rounded-full">
                <span className="text-white text-xs font-medium">New</span>
              </div>
              <span className="text-black dark:text-white text-sm">Smart Finance. Real Freedom.</span>
            </div>

            {/* Headline */}
            <h1 className="font-semibold text-[#0d0d0d] dark:text-white text-4xl sm:text-5xl lg:text-[64px] tracking-tight leading-tight transition-colors duration-300">
              Control your financial future easily with us
            </h1>

            {/* Subtitle */}
            <p className="text-[#808080] text-base leading-6 max-w-lg">
              For easy money management to financial goals and investments. Manage your money effortlessly with a fast, secure and modern digital banking experience designed for you.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button
                onClick={() => navigate("/signup")}
                className="w-full sm:w-auto px-6 py-3 bg-[#3328bf] rounded-lg font-semibold text-white text-base hover:bg-[#2a20a8] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Open Account
              </Button>
              <button className="inline-flex items-center gap-1 bg-transparent border-none cursor-pointer group">
                <span className="font-semibold text-[#616161] dark:text-[#aaaaaa] text-base group-hover:text-[#3328bf] transition-colors duration-200">
                  Learn More
                </span>
                <ArrowRightIcon className="w-5 h-5 text-[#616161] dark:text-[#aaaaaa] group-hover:text-[#3328bf] group-hover:translate-x-1 transition-all duration-200" />
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-5">
              <div className="flex">
                {["#6600ff", "#3328bf", "#8338ec", "#00c9a7", "#3a86ff"].map((color, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 md:w-[46px] md:h-[46px] rounded-full border-[3px] border-white dark:border-[#0d0d1a] flex items-center justify-center text-white text-sm font-bold"
                    style={{ backgroundColor: color, marginLeft: i === 0 ? 0 : -12 }}
                  >
                    {["S", "A", "M", "J", "R"][i]}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[#0d0d0d] dark:text-white text-2xl md:text-3xl tracking-tight transition-colors duration-300">
                  1k + Users
                </span>
                <span className="text-sm text-[#808080]">Trusted worldwide</span>
              </div>
            </div>

            {/* Phone mockup — mobile only, below content */}
            <div className="flex lg:hidden justify-center w-full mt-4">
              <img
                src={phoneFrameImg}
                alt="SageVault app on phone"
                className="w-[220px] sm:w-[260px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
