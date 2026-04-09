import Contact from "@/app/contact/section/Contact";
import FooterSection from "@/sections/FooterSection";
import NavBar from "@/components/NavBar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | theHUT",
  description:
    "Get in touch with theHUT for enquiries, reservations, or collaborations. We’re here to help you connect.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact theHUT",
    description: "Reach out to theHUT for enquiries, bookings, and more.",
    type: "website",
    locale: "en_GB",
    siteName: "theHUT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact theHUT",
    description: "Have a question? Connect with theHUT.",
  },
};

const page = ({}) => {
  return (
    <main className="relative flex h-full w-full">
      <div className="flex h-full w-full flex-col items-center justify-center bg-background">
        <NavBar />
        <div className="w-full h-16 md:h-6 " />
        <Contact />
        <FooterSection />
      </div>
    </main>
  );
};

export default page;
