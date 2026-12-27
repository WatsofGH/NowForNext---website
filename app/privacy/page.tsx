import type { Metadata } from "next";
import Link from "next/link";
import Footer, { LEGAL } from "@/components/ui/footer";

export const metadata: Metadata = {
  title: "Privacy statement | NowForNext",
  description: "Privacy statement of Now for Next B.V.",
};

const LAST_UPDATED = "27 December 2026";

const VIMEO_TITLE = "Embedded video (Vimeo)";
const BODY = "mt-2 leading-[1.8] text-[clamp(0.85rem,1.3vw,1rem)]";
const LINK = "underline hover:text-[#9EA9BA] transition-colors";

export default function PrivacyPage() {
  return (
    <div className="w-full bg-[#FEFEFE] font-['Helvetica_Neue',_Helvetica,_Arial,_sans-serif]">
      <header className="sticky top-0 z-50 w-full bg-[#FEFEFE] px-4 xl:px-6 pb-3 pt-4 select-none">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex-shrink-0 w-[180px]">
            <img src="/nfn_logo.webp" alt="NowForNext" className="w-full h-auto pt-1" />
          </Link>
          <Link href="/" className="text-sm font-semibold text-[#1B286B] hover:text-[#9EA9BA] transition-colors">
            &larr; BACK
          </Link>
        </div>
      </header>

      <main className="w-full p-5">
        <div className="bg-[#EDEFF2] px-10 md:px-16 lg:px-24 py-16 min-h-[85vh]">
          <div className="max-w-[800px] text-[#1B286B]">
            <h1 className="mb-10 text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] xl:text-[3rem] font-extrabold leading-tight tracking-tight">
              PRIVACY STATEMENT
            </h1>
            <p className={`${BODY} mb-8`}>Last updated: {LAST_UPDATED}</p>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">Who we are</h2>
              <p className={BODY}>
                {LEGAL.name}, {LEGAL.address}, Chamber of Commerce (KvK) {LEGAL.kvk}, is responsible
                for the processing of personal data described here. You can reach us at{" "}
                <a className={LINK} href={`mailto:${LEGAL.email}`}>
                  {LEGAL.email}
                </a>
                . This website is a business card: it has no forms, accounts or analytics.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">When you email us</h2>
              <p className={BODY}>
                If you send us an email, we process your email address, name and the contents of your
                message to answer you and to follow up on your request. We keep this correspondence
                for as long as needed for that purpose and periodically clear out old messages, unless
                a business relationship or a legal obligation requires us to keep them longer. Our
                email provider, Microsoft, handles the messages on our behalf and may process data in the
                United States under the EU-US Data Privacy Framework or standard contractual clauses.
                Legal basis: our legitimate interest in answering enquiries.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">Visiting this website</h2>
              <p className={BODY}>
                The website is hosted on GitHub Pages (GitHub, Inc., part of Microsoft, United States).
                When you visit, GitHub receives technical data such as your IP address and browser
                details to deliver the pages and keep the service secure. We do not receive or use this
                data. GitHub may process it in the United States under the EU-US Data Privacy Framework or
                standard contractual clauses. See{" "}
                <a className={LINK} href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">
                  GitHub&rsquo;s privacy statement
                </a>
                . Legal basis: our legitimate interest in running a secure website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">{VIMEO_TITLE}</h2>
              <p className={BODY}>
                Our website embeds a video hosted by Vimeo, Inc. (United States). It loads in the
                background as you scroll towards it, so Vimeo receives your IP address and browser
                details even if you don&rsquo;t play it. We use Vimeo&rsquo;s &ldquo;do not
                track&rdquo; setting, so no tracking cookies are set. Vimeo may process data in the
                United States under the EU-US Data Privacy Framework or standard contractual clauses.
                See Vimeo&rsquo;s privacy policy:{" "}
                <a className={LINK} href="https://vimeo.com/privacy" target="_blank" rel="noopener">
                  https://vimeo.com/privacy
                </a>
                . Legal basis: our legitimate interest in showing our video on this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">Cookies</h2>
              <p className={BODY}>
                We do not use analytics or advertising cookies. The embedded Vimeo video sets only
                cookies needed to secure and run the player, so there is no cookie banner.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">Your rights</h2>
              <p className={BODY}>
                You can ask us for access to, correction or deletion of your personal data, restriction
                of its processing, a copy of it, or object to its use. Email us at{" "}
                <a className={LINK} href={`mailto:${LEGAL.email}`}>
                  {LEGAL.email}
                </a>
                ; we reply within one month. We do not make automated decisions about you. You can also
                lodge a complaint with the Dutch Data Protection Authority (
                <a className={LINK} href="https://autoriteitpersoonsgegevens.nl" target="_blank" rel="noopener">
                  Autoriteit Persoonsgegevens
                </a>
                ).
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
