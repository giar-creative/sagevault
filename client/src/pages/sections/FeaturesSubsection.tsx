import { CheckCircleIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Smart Account Dashboard",
    description: "View your balance, track spending, and manage your account in real time.",
  },
  {
    title: "Fast Transactions",
    description: "Send and receive money instantly with zero stress.",
  },
  {
    title: "Secure Banking",
    description: "Your data is protected with top level encryption and security systems.",
  },
  {
    title: "User Friendly Interface",
    description: "Clean and simple design that makes it easy for you to navigate.",
  },
];

export const FeaturesSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center justify-center bg-white dark:bg-[#0d0d1a] transition-colors duration-300">
      <div className="flex flex-col lg:flex-row items-start justify-center gap-8 px-4 md:px-8 lg:px-[15px] py-[55px] w-full max-w-[1196px] mx-auto">
        {/* Left: Badge + Heading */}
        <div className="flex flex-col items-start gap-3 lg:flex-shrink-0 lg:w-[300px]">
          <div className="inline-flex items-center justify-center gap-2.5 px-3 py-1.5 rounded-[50px] border border-solid border-[#3328bf]">
            <span className="text-[#3328bf] dark:text-[#7c6ef5] text-sm font-medium whitespace-nowrap">
              Features
            </span>
          </div>
          <h2 className="font-medium text-[#0d0d0d] dark:text-white text-3xl md:text-4xl tracking-tight leading-tight transition-colors duration-300">
            Feature Spotlight: What Sets Us Apart
          </h2>
        </div>

        {/* Right: 2x2 grid of feature cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="flex flex-col items-start gap-4 p-6 rounded-[20px] border border-solid border-[#d6d6d6] dark:border-[#ffffff20] bg-white dark:bg-[#1a1a2e] shadow-none hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default"
            >
              <CardContent className="flex flex-col items-start gap-4 p-0 w-full">
                <div className="flex flex-col items-start justify-center gap-3 w-full">
                  <div className="inline-flex items-center justify-center p-2 bg-[#fcfcfc] dark:bg-[#3328bf20] rounded-full border border-solid border-[#3328bf] shadow-sm">
                    <CheckCircleIcon className="w-5 h-5 text-[#3328bf]" />
                  </div>
                  <h3 className="font-medium text-[#0d0d0d] dark:text-white text-xl leading-8 transition-colors duration-300">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-[#808080] text-base leading-6">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
