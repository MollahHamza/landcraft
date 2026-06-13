import { Mail, MapPin, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import InquiryForm from "@/components/InquiryForm";

export const metadata = { title: "Contact — Land Craft" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Get in"
        highlight="Touch"
        subtitle="Questions about verification, buying, or building? Our team is here to help."
      />
      <div className="container-x grid grid-cols-1 gap-12 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-ink">Contact details</h2>
          <div className="mt-6 space-y-4">
            <ContactRow icon={<MapPin className="h-5 w-5" />} title="Office" value="House 65, Road 12, Gulshan-2, Dhaka 1212" />
            <ContactRow icon={<Phone className="h-5 w-5" />} title="Phone" value="+880 9XXX-XXXXXX" />
            <ContactRow icon={<Mail className="h-5 w-5" />} title="Email" value="info@landcraft.top" />
          </div>
          <div className="mt-8 rounded-2xl bg-brand-50 p-6 text-sm text-ink-soft">
            <p className="font-semibold text-ink">Business hours</p>
            <p className="mt-1">Saturday – Thursday: 9:00 AM – 7:00 PM</p>
            <p>Friday: Closed</p>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-extrabold text-ink">Send a message</h2>
          <InquiryForm kind="contact" submitLabel="Send Message" />
        </div>
      </div>
    </>
  );
}

function ContactRow({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="text-sm text-ink-muted">{value}</p>
      </div>
    </div>
  );
}
