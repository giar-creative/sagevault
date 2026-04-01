import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import testimonialImg from "@/figma images/testimonial.png";
import testimonial2Img from "@/figma images/testimonial 2.jpg";
import testimonial3Img from "@/figma images/testimonial 3.PNG";

const testimonials = [
  {
    quote: '"SageVault has a natural talent for creating immersive finance solutions that resonates with users. Their work consistently exceeded expectations."',
    name: "Michael Reynolds",
    role: "CEO, ExploreMore Ads",
    initials: "MR",
    color: "from-[#3328bf] to-[#6600ff]",
    image: testimonialImg,
    stat1Label: "Revenue Growth",
    stat1Value: "+142%",
    stat2Label: "Team Size",
    stat2Value: "48 people",
  },
  {
    quote: '"Switching to SageVault transformed how we handle cross-border payments. The dashboard is intuitive and the transfers are lightning fast."',
    name: "Andrew Okonkwo",
    role: "CFO, TechScale Africa",
    initials: "AO",
    color: "from-[#6600ff] to-[#00c9a7]",
    image: testimonial2Img,
    stat1Label: "Cost Saved",
    stat1Value: "₦85K",
    stat2Label: "Transactions",
    stat2Value: "12K+/mo",
  },
  {
    quote: '"We processed ₦2M in international payments last quarter alone. SageVault makes it look easy with zero hidden fees and real-time tracking."',
    name: "Sarah Chen",
    role: "Head of Finance, NovaCorp",
    initials: "SC",
    color: "from-[#3a86ff] to-[#8338ec]",
    image: testimonial3Img,
    stat1Label: "Processed",
    stat1Value: "₦2M+",
    stat2Label: "Countries",
    stat2Value: "34",
  },
];

function TestimonialAvatar({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div className="w-full max-w-[340px] md:max-w-[448px] aspect-square rounded-[20px] overflow-hidden relative flex-shrink-0 mx-auto lg:mx-0">
      <img
        src={testimonial.image}
        alt="Testimonial background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
    </div>
  );
}

export const TestimonialSectionsSubsection = (): JSX.Element => {
  const [current, setCurrent] = useState(0);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const testimonial = testimonials[current];

  return (
    <section className="flex flex-col w-full items-center bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
      <div className="flex flex-col items-center gap-10 md:gap-[50px] px-4 md:px-[15px] py-12 md:py-[55px] w-full bg-white dark:bg-transparent">
        {/* Header */}
        <div className="flex flex-col w-full max-w-[1120px] items-start justify-center gap-4">
          <div className="flex flex-col items-start gap-2.5 w-full">
            <Badge
              variant="outline"
              className="inline-flex items-center justify-center gap-1 px-3 py-1 bg-[#f9f9fb] dark:bg-[#1a1a2e] rounded-[500px] border-0 text-[#3328bf] dark:text-[#7c6ef5] font-medium text-sm whitespace-nowrap"
            >
              Testimonials
            </Badge>

            <h2 className="font-medium text-[#0d0d0d] dark:text-white text-3xl md:text-5xl tracking-tight leading-tight md:leading-[60px] transition-colors duration-300">
              What Our Users Say
            </h2>
          </div>

          <p className="text-[#808080] text-base leading-6">
            Discover the inspiration behind Sagevault, where we help users gain
            financial freedom.
          </p>
        </div>

        {/* Content Row */}
        <div className="flex flex-col lg:flex-row w-full max-w-[1120px] items-center gap-8 lg:gap-10">
          {/* Avatar card */}
          <TestimonialAvatar testimonial={testimonial} />

          {/* Testimonial content */}
          <div className="flex flex-col flex-1 items-center gap-10 md:gap-16 w-full">
            {/* Quote block */}
            <div className="flex flex-col items-start gap-5 w-full">
              <svg width="50" height="50" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Quote">
                <text x="0" y="52" fontSize="72" fontFamily="'Plus Jakarta Sans', Helvetica" fill="#3328bf" fontWeight="700">&#8220;</text>
              </svg>

              <blockquote className="w-full font-medium text-[#0d0d0d] dark:text-white text-xl md:text-3xl leading-8 md:leading-[38px] transition-colors duration-300">
                {testimonial.quote}
              </blockquote>
            </div>

            {/* Author + Navigation */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-5">
              <div className="flex flex-col items-start gap-1">
                <p className="font-medium text-[#0d0d0d] dark:text-white text-xl md:text-2xl leading-8 transition-colors duration-300">
                  {testimonial.name}
                </p>
                <p className="text-[#808080] text-base leading-6">
                  {testimonial.role}
                </p>

                {/* Dots indicator */}
                <div className="flex gap-2 mt-3">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-[#3328bf]" : "w-2 bg-gray-300 dark:bg-[#ffffff30]"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="inline-flex items-center justify-center gap-3.5">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePrev}
                  className="h-auto p-3 bg-[#f9f9fb] dark:bg-[#1a1a2e] rounded-lg border border-solid border-[#d6d6d6] dark:border-[#ffffff20] hover:bg-gray-100 dark:hover:bg-[#ffffff10] transition-colors duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeftIcon className="w-5 h-5 text-[#0d0d0d] dark:text-white" />
                </Button>

                <Button
                  size="icon"
                  onClick={handleNext}
                  className="h-auto p-3 bg-[#3328bf] rounded-lg border border-solid border-[#3328bf] hover:bg-[#2a20a8] hover:scale-105 active:scale-95 transition-all duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRightIcon className="w-5 h-5 text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
