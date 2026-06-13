import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Terms of Service — Land Craft" };

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of" highlight="Service" />
      <div className="container-x max-w-3xl py-12 text-ink-soft">
        <p className="leading-relaxed">
          By using Land Craft you agree to use the platform lawfully and to provide
          accurate information in your requests. Land Craft facilitates connections
          between users and verified professionals.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">Use of the platform</h2>
        <p className="mt-2 leading-relaxed">
          Listings and verification results are provided in good faith. Always
          conduct your own due diligence before completing any transaction.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">Limitation</h2>
        <p className="mt-2 leading-relaxed">
          This is a demonstration project. No real transactions are processed.
        </p>
      </div>
    </>
  );
}
