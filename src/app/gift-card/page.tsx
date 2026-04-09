import NavBar from "@/components/NavBar";
import type { Metadata } from "next";
import React, { Suspense } from "react";


export const metadata: Metadata = {
  title: "Gift Cards | theHUT",
  description:
    "Share the experience of theHUT. Perfect for any occasion — gift handcrafted coffee, calm moments, and meaningful connections.",
  alternates: {
    canonical: "/gift-card",
  },
  openGraph: {
    title: "theHUT Gift Cards",
    description:
      "Give the gift of coffee, comfort, and connection with a theHUT gift card.",
    type: "website",
    locale: "en_GB",
    siteName: "theHUT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gift Cards | theHUT",
    description: "A thoughtful gift for coffee lovers — theHUT gift cards.",
  },
};

export default async function GiftCard(props: {
  searchParams: Promise<{ activate?: string; balance?: string }>;
}) {
  const searchParams = await props.searchParams;
  const { activate, balance } = searchParams;

  const restaurantId = process.env.NEXT_PUBLIC_RESTAURANT_ID;
  const api = process.env.NEXT_PUBLIC_GIFTCARD_IFRAME_URL;

  const endPoint = activate
    ? `activate?code=${activate}`
    : balance
      ? `balance?code=${balance}`
      : "new-card";

  return (
    <main className="relative h-screen w-full bg-background flex-col">
      <div className="flex h-full w-full flex-col items-center justify-center">
        <NavBar />
        <div className="h-[10vh]" id="hero"></div>

        <div className="flex h-[100vh] w-full flex-1 items-center justify-center p-4">
          <Suspense fallback={<GiftCardSkeleton />}>
            <iframe
              src={`${api}/${restaurantId}/${endPoint}`}
              className="h-full w-full rounded-lg border-0"
              title="Embedded Project"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

function GiftCardSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
    </div>
  );
}
