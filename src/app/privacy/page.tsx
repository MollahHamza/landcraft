import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Privacy Policy — Land Craft" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy" highlight="Policy" />
      <div className="container-x prose-sm max-w-3xl py-12 text-ink-soft">
        <p className="leading-relaxed">
          Land Craft respects your privacy. This demo platform collects only the
          information you voluntarily submit through our forms (name, email, phone,
          and request details) to respond to your inquiries.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">What we collect</h2>
        <p className="mt-2 leading-relaxed">
          Contact details and the content of any request you send. We do not sell
          your data to third parties.
        </p>
        <h2 className="mt-8 text-xl font-bold text-ink">How we use it</h2>
        <p className="mt-2 leading-relaxed">
          Solely to process your verification, listing, or service request and to
          contact you about it.
        </p>
        <p className="mt-8 text-sm text-ink-muted">
          This is a demonstration project and not a live commercial service.
        </p>
      </div>
    </>
  );
}
