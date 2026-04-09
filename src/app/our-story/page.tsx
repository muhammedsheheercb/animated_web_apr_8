import FooterSection from "@/sections/FooterSection";
import NavBar from "@/components/NavBar";
import Hero from "./section/Hero";
import Story from "./section/Story";
import JoinUs from "./section/JoinUs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | theHUT",
  description:
    "Discover the story behind theHUT — a space built around coffee, craftsmanship, and meaningful moments.",
  alternates: {
    canonical: "/our-story",
  },
  openGraph: {
    title: "Our Story | theHUT",
    description:
      "Explore how theHUT became a sanctuary for coffee lovers and shared experiences.",
    type: "article",
    locale: "en_GB",
    siteName: "theHUT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | theHUT",
    description:
      "A journey built on coffee, craft, and connection — theHUT story.",
  },
};

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-background">
        <NavBar />
        <div className=" w-full h-10 md:h-4  " />
        <Hero />
        <JoinUs />
        <Story />
        <FooterSection />
      </div>
    </main>
  );
};

export default page;
