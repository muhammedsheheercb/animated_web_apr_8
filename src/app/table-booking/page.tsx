import NavBar from "@/components/NavBar";
import { getRestaurant } from "@/lib/getRestaurant";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Table | theHUT",
  description:
    "Reserve your table at theHUT and enjoy handcrafted coffee in a calm and welcoming space.",
  alternates: {
    canonical: "/table-booking",
  },
  openGraph: {
    title: "Book a Table | theHUT",
    description: "Plan your visit and reserve your spot at theHUT.",
    type: "website",
    locale: "en_GB",
    siteName: "theHUT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Table | theHUT",
    description: "Reserve your theHUT experience and enjoy the moment.",
  },
};
async function Page() {
  const restaurant = await getRestaurant();
  const slug = restaurant?.slug;
  return (
    <div
      className="w-full min-h-screen flex flex-col items-center pt-[15vh] pb-10 px-4"
      style={{ backgroundColor: "#f5ede1" }}
    >
      <NavBar />
      <div className="w-full max-w-5xl h-[800px] shadow-xl rounded-lg">
        <iframe
          src={`https://table-booking-module-staging.vercel.app/${slug}/table-booking/iframe?variant=modern&theme=light`}
          className="w-full h-full rounded-lg border-2"
          style={{ borderColor: "#A0826D" }}
          title="Table Booking"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default Page;
