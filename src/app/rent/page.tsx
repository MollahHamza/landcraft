import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import PropertyBrowser from "@/components/PropertyBrowser";

export const metadata = { title: "Rent Property — Land Craft" };

export default function RentPage() {
  return (
    <>
      <PageHeader
        title="Rent or"
        highlight="Lease Properties"
        subtitle="Ready-to-move rentals with verified landlords and transparent agreements."
      />
      <Suspense>
        <PropertyBrowser listing="rent" />
      </Suspense>
    </>
  );
}
