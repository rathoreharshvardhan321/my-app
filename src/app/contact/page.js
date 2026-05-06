import ContactForm from "../components/ContactForm";
import PageHeader from "../components/ui/PageHeader";
import EnrollIcon from "../components/ui/EnrollIcon";
import { getSiteData } from "@/lib/get-site-data";
import { formatAddress } from "@/lib/site-helpers";
import { formatPhoneDisplayFromTel, telHref } from "@/lib/phone";

export async function generateMetadata() {
  const { site } = await getSiteData();
  return {
    title: "Contact",
    description: `Contact ${site.name} — Kirari, Delhi. Call ${formatPhoneDisplayFromTel(site.phoneTel)}, visit 9 AM–9 PM.`,
  };
}

export default async function ContactPage() {
  const { site } = await getSiteData();

  return (
    <div className="relative overflow-hidden bg-[#f8fafc]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(124,58,237,0.12),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <PageHeader
          crumbs={[
            { href: "/", label: "Home" },
            { href: "/contact", label: "Contact" },
          ]}
          eyebrow="Visit & enquire"
          variant="light"
          title={
            <>
              Contact <span className="text-gradient">us</span>
            </>
          }
          description="Walk in any day between 9 AM and 9 PM, or send an enquiry — we respond quickly on phone and WhatsApp."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="shadow-card rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">Centre details</h2>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#c23b2a]/80">
                  Address
                </dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{formatAddress(site)}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#c23b2a]/80">
                  Phone
                </dt>
                <dd className="mt-2 space-y-4">
                  <a
                    href={telHref(site.phoneTel)}
                    className="block text-lg font-semibold tracking-[0.06em] text-[#b23626] hover:text-[#8f2b1f]"
                  >
                    {formatPhoneDisplayFromTel(site.phoneTel)}
                  </a>
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    <a
                      href="#enquiry-form"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c23b2a] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-red-500/25 transition hover:bg-[#a63224]"
                    >
                      <EnrollIcon className="h-4 w-4 shrink-0 text-white" />
                      Enroll now
                    </a>
                  </div>
                </dd>
              </div>
              {site.email ? (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#c23b2a]/80">
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a href={`mailto:${site.email}`} className="text-[#b23626] hover:text-[#8f2b1f]">
                      {site.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-[#c23b2a]/80">
                  Hours
                </dt>
                <dd className="mt-2 text-slate-700">{site.hours}</dd>
              </div>
            </dl>
          </div>
          <div id="enquiry-form">
            <h2 className="font-display text-xl font-bold text-slate-900">Enquiry form</h2>
            <p className="mt-2 text-sm text-slate-600">
              Share the student&apos;s class and goals — we&apos;ll suggest the right batch and fee
              plan.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
