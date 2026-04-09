import { FadeInUp } from "@/components/Animation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Story: React.FC = () => {
  return (
    <section className="relative w-full bg-background py-12 md:py-24">
      <div className="flex w-full flex-col items-center justify-center gap-12 px-4 md:flex-row md:gap-20 lg:px-14">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2">
          <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/story/1.avif"
              alt="theHUT Coffee Experience"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="flex w-full flex-col items-start justify-center gap-6 md:w-1/2">
          <FadeInUp>
            <h4 className="text-foreground font-plus_jakarta_sans font-[500] tracking-[18%] uppercase text-sm">
              Our Journey
            </h4>
          </FadeInUp>

          <h1 className="text-foreground font-[300] font-host_grotesk tracking-[-2%] leading-[110%] text-4xl md:text-6xl">
            Crafted for Moments, <br />
            <span className="italic font-playfair_display">
              Built Around Coffee
            </span>
          </h1>

          <FadeInUp delay={0.2} className="space-y-6">
            <p className="text-foreground font-plus_jakarta_sans text-sm md:text-base font-[400] leading-[1.8] tracking-[-1%]">
              <span className="font-semibold">theHUT</span> was created as a
              space where coffee goes beyond the cup — becoming a part of your
              everyday moments. From the aroma of freshly ground beans to the
              warmth of every pour, we focus on delivering an experience that
              feels both personal and unforgettable.
            </p>

            <p className="text-foreground font-plus_jakarta_sans text-sm md:text-base font-[400] leading-[1.8] tracking-[-1%]">
              Rooted in craftsmanship and simplicity, we bring together
              carefully sourced beans, skilled brewing, and a calming
              atmosphere. Whether it’s a quiet morning, a deep conversation, or
              a creative break, theHUT is designed to be your place to pause,
              connect, and enjoy.
            </p>
          </FadeInUp>

          {/* Action Button */}
          <FadeInUp delay={0.4} className="mt-4">
            <Link href="/table-booking">
              <Button
                variant="outline"
                size="lg"
                className="text-xs w-full md:w-auto rounded-full uppercase font-[500] px-6 py-6 tracking-[18%] text-center 
                hover:bg-foreground hover:text-background text-foreground border-foreground ring ring-foreground 
                bg-transparent font-plus_jakarta_sans transition-all duration-300"
              >
                Book a Table
              </Button>
            </Link>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
};

export default Story;
