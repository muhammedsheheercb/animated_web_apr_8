// ─── Contact Page (Server Component) ────────────────────────────────────────

import { getRestaurant } from "@/lib/getRestaurant";
import { groupOpeningHours } from "@/lib/openingHours";
import ContactClient from "./Contactclient";

export default async function Contact() {
  const restaurant = await getRestaurant();

  if (!restaurant) {
    return (
      <div className="flex h-screen w-full items-center justify-center px-8 py-12">
        <div className="text-center">
          <h1 className="font-host_grotesk mb-4 text-3xl font-[300] uppercase tracking-[-1%] text-foreground">
            Unable to Load
          </h1>
          <p className="font-host_grotesk text-sm text-foreground/70">
            Failed to load restaurant data. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const openingHoursGroups = groupOpeningHours(restaurant?.openHours);

  return (
    <ContactClient
      restaurant={restaurant}
      openingHoursGroups={openingHoursGroups}
    />
  );
}
