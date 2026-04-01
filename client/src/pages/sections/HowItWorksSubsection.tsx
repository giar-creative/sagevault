import { Card, CardContent } from "@/components/ui/card";
import zeroFeesImg from "@/figma images/zero hidden fees.png";

const steps = [
  {
    title: "Create an Account",
    description: "Sign up in minutes with your basic details",
  },
  {
    title: "Set up profile",
    description: "Secure your account and personalize your experience",
  },
  {
    title: "Start Banking",
    description: "Send, receive, and manage your money instantly",
  },
];

function ZeroFeeCard() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-6">
      <img
        src={zeroFeesImg}
        alt="Zero hidden fees"
        className="w-full h-full object-cover rounded-[19.7px]"
      />
    </div>
  );
}

export const HowItWorksSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center justify-center bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
      <div className="flex flex-col items-center justify-center gap-10 md:gap-[50px] px-4 md:px-[15px] py-14 md:py-[100px] w-full bg-white dark:bg-transparent">
        {/* Header row */}
        <div className="flex flex-col md:flex-row w-full max-w-[1120px] items-start justify-between gap-5 md:gap-8">
          <div className="flex flex-col items-start gap-1 flex-1">
            <p className="font-medium text-[#3328bf] dark:text-[#7c6ef5] text-sm leading-5">
              How it Works
            </p>
            <h2 className="font-medium text-[#0d0d0d] dark:text-white text-3xl md:text-5xl tracking-tight leading-tight md:leading-[60px] transition-colors duration-300">
              Get Started in 3 Easy Steps
            </h2>
          </div>

          <p className="text-[#808080] text-base leading-6 md:max-w-[486px]">
            At its core, transforming dreams into reality begins with a clear
            vision. It's about envisioning the future you desire and
            setting goals that align with your dreams. This vision serves as
            your guiding star, illuminating the path forward.
          </p>
        </div>

        {/* Content row */}
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-[76px] w-full max-w-[1120px]">
          {/* Steps */}
          <div className="flex w-full lg:w-[558px] items-start gap-4">
            <div className="flex flex-col items-center w-[18px] self-stretch justify-between py-1 flex-shrink-0">
              {steps.map((_, index) => (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div className="w-[18px] h-[18px] rounded-full bg-[#3328bf] border-4 border-[#dddafd] flex-shrink-0" />
                  {index < steps.length - 1 && (
                    <div className="flex-1 w-[2px] bg-[#dddafd] my-1" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start gap-10 flex-1">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-start gap-2">
                  <h3 className="font-medium text-[#0d0d0d] dark:text-white text-xl md:text-2xl leading-8 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[#808080] text-base leading-6">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <Card className="relative w-full lg:w-[507px] h-[280px] md:h-[405px] bg-[#dddafd] dark:bg-[#1e1b4b] rounded-[19.7px] overflow-hidden border-0 shadow-none flex-shrink-0 transition-colors duration-300">
            <CardContent className="p-0 w-full h-full relative">
              <ZeroFeeCard />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
