import { FadeInUp, StaggerTextReveal } from "@/components/Animation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative w-full bg-background py-20 md:py-28 overflow-hidden"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col-reverse items-start justify-between gap-12 px-4 md:flex-row md:gap-20 lg:px-14">
        {/* Left Content */}
        <div className="flex w-full flex-col items-start justify-center gap-6 md:w-1/2">
          <FadeInUp>
            <span className="text-foreground font-plus_jakarta_sans font-[500] tracking-[18%] uppercase text-sm">
              Our Story
            </span>
          </FadeInUp>

          <StaggerTextReveal
            text="Where Every Cup Tells a Story"
            className="text-foreground font-[300] font-host_grotesk tracking-[-2%] leading-[110%] text-4xl md:text-6xl xl:text-[72px]"
          />

          <FadeInUp delay={0.2}>
            <p className="text-foreground font-plus_jakarta_sans text-sm md:text-base font-[400] tracking-[-1%] leading-[1.8] max-w-[480px]">
              At <span className="font-semibold">theHUT</span>, coffee is more
              than a drink — it’s an experience crafted with passion and
              purpose. From carefully sourced beans to every precise pour, we
              bring together flavour, warmth, and atmosphere in perfect harmony.
              <br />
              <br />
              Built as a sanctuary for coffee lovers, theHUT is where
              conversations begin, ideas grow, and every visit becomes a moment
              to remember.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.4}>
            <Link href="/menu">
              <Button
                variant="outline"
                size="lg"
                aria-label="Explore theHUT Menu"
                className="text-xs w-full md:w-auto rounded-full uppercase font-[500] px-6 py-6 tracking-[18%] text-center 
                hover:bg-foreground hover:text-background text-foreground border-foreground ring ring-foreground 
                bg-transparent font-plus_jakarta_sans transition-all duration-300"
              >
                Explore the Menu
              </Button>
            </Link>
          </FadeInUp>
        </div>

        {/* Right Image */}
        <div className="flex w-full justify-center md:w-1/2 md:justify-end">
          <div className="relative h-[300px] w-full overflow-hidden rounded-2xl md:h-[500px] xl:h-[600px] shadow-xl">
            <Image
              src="/images/story/2.avif"
              alt="theHUT Cafe Experience"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
