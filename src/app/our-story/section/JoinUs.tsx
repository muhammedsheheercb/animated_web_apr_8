import { FadeInUp, StaggerTextReveal } from "@/components/Animation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const JoinUs = () => {
  return (
    <section
      className="relative flex w-full items-center justify-center bg-cover bg-fixed bg-center px-4 py-24 md:py-36"
      style={{
        backgroundImage: "url('/images/story/3.avif')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <FadeInUp>
            <h4 className="text-white/70 font-plus_jakarta_sans text-xs font-[500] uppercase tracking-[18%]">
              The Experience
            </h4>
          </FadeInUp>
          <h1
            className="text-white font-[300] font-host_grotesk text-center
          text-4xl md:text-6xl lg:text-7xl leading-[110%] tracking-[-2%]"
          >
            Take a Seat. Slow Down. Stay a While.
          </h1>
        </div>

        <FadeInUp delay={0.3}>
          <p className="max-w-2xl text-white/80 font-plus_jakarta_sans text-sm md:text-base font-[400] leading-[1.8] tracking-[-1%]">
            At <span className="font-semibold text-white">theHUT</span>, every
            visit is an invitation to pause and reconnect. Whether it’s your
            morning ritual, a quiet escape, or a moment shared with friends, we
            craft each cup to bring comfort, clarity, and connection.
            <br />
            <br />
            Step into a space where flavour meets feeling — and every detail is
            designed to make you stay just a little longer.
          </p>
        </FadeInUp>

        <FadeInUp delay={0.5} className="flex flex-col gap-4 pt-6 sm:flex-row">
          <Link href="/menu">
            <Button
              size="lg"
              className="text-xs rounded-full px-6 py-6 uppercase font-[500] tracking-[18%] 
              bg-white text-black hover:bg-white/90 transition-all font-plus_jakarta_sans"
            >
              Explore the Menu
            </Button>
          </Link>

          <Link href="/table-booking">
            <Button
              variant="outline"
              size="lg"
              className="text-xs rounded-full px-6 py-6 uppercase font-[500] tracking-[18%] 
              border-white text-foreground hover:bg-white hover:text-black transition-all 
              font-plus_jakarta_sans"
            >
              Book a Table
            </Button>
          </Link>
        </FadeInUp>
      </div>
    </section>
  );
};

export default JoinUs;
