import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import PropertyBrowser from "@/components/PropertyBrowser";

export const metadata = { title: "Buy Property — Land Craft" };

export default function BuyPage() {
  return (
    <>
      <PageHeader
        title="Find Your"
        highlight="Dream Property"
        subtitle="Browse verified properties for sale across Bangladesh. Every listing is checked by our legal and survey teams."
      />
      <Suspense>
        <PropertyBrowser listing="buy" />
      </Suspense>
    </>
  );
}
