import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import gim1 from "@/figma images/gim1.png";
import gim2 from "@/figma images/gim2.png";
import gim3 from "@/figma images/gim3.png";

const paragraphs = [
  "Too many digital banking platforms today are slow, confusing, or built without fully considering the people who use them. Basic actions like checking your balance or making a transfer often come with unnecessary steps and friction.",
  "We believed it could be better. So we set out to build a platform that feels simple, fast, and effortless from the very first interaction. This wasn't the work of just one perspective — it was a collaboration built with the user in mind. No clutter. No confusion. Just a clean and intuitive experience that makes managing money feel natural.",
];

const teamCards = [
  {
    image: gim1,
    gradient: "from-[#3328bf] to-[#6600ff]",
    initials: "WD",
    name: "Web Developer",
    role: "Platform Engineer",
    stats: [
      { label: "Uptime", value: "99.9%" },
      { label: "APIs", value: "24+" },
    ],
    icon: "💻",
    badge: "Backend",
  },
  {
    image: gim2,
    gradient: "from-[#6600ff] to-[#00c9a7]",
    initials: "MA",
    name: "Mobile Dev",
    role: "App Architect",
    stats: [
      { label: "Platforms", value: "iOS & Android" },
      { label: "Rating", value: "4.9 ★" },
    ],
    icon: "📱",
    badge: "Mobile",
  },
  {
    image: gim3,
    gradient: "from-[#3a86ff] to-[#8338ec]",
    initials: "AI",
    name: "AI Engineer",
    role: "ML & Automation",
    stats: [
      { label: "Models", value: "12+" },
      { label: "Accuracy", value: "97.4%" },
    ],
    icon: "🤖",
    badge: "AI",
  },
];

export const AboutUsSubsection = (): JSX.Element => {
  const [, navigate] = useLocation();

  return (
    <section className="flex w-full items-center justify-center bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
      <div className="flex flex-col items-center justify-center gap-12 px-4 md:px-[15px] py-[55px] w-full">
        {/* Main content container */}
        <div className="flex flex-col w-full max-w-[1120px] items-center gap-8">
          <h2 className="w-full font-medium text-[#0d0d0d] dark:text-white text-3xl md:text-5xl text-center tracking-tight leading-tight md:leading-[60px] transition-colors duration-300">
            The Faces and Stories Behind Sagevault
          </h2>

          <div className="flex flex-col items-start gap-4 w-full max-w-3xl mx-auto">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="self-stretch [font-family:'Plus_Jakarta_Sans',Helvetica] font-normal text-[#808080] text-base tracking-[0] leading-6 text-center"
              >
                {text}
              </p>
            ))}
          </div>

          <Button
            onClick={() => navigate("/signup")}
            className="h-auto inline-flex items-center justify-center gap-1 px-5 py-3 bg-[#3328bf] rounded-lg [font-family:'Plus_Jakarta_Sans',Helvetica] font-semibold text-white text-base whitespace-nowrap hover:bg-[#2a20a8] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Get Started
          </Button>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-[1120px] gap-5 md:gap-7">
          {teamCards.map((card, i) => (
            <div
              key={i}
              className="relative w-full aspect-square max-w-[340px] mx-auto rounded-[20px] overflow-hidden group cursor-default"
            >
              {/* Image background */}
              <img 
                src={card.image} 
                alt={card.name}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                  backgroundSize: "30px 30px"
                }}
              />

              {/* Blurred circle accent */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -top-5 -left-5 w-24 h-24 rounded-full bg-white/5 blur-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
