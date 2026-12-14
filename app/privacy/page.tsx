import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/ui/footer";

export const metadata: Metadata = {
  title: "Privacy statement | NowForNext",
  description: "Privacy statement of Now for Next B.V.",
};

// TODO: the full privacy statement is written in a separate ticket; this only covers the Vimeo embed.
const VIMEO_TITLE = "Embedded video (Vimeo)";
const VIMEO_PARAGRAPHS = [
  "Our website embeds a video hosted by Vimeo, Inc. (United States). It loads in the background as you scroll towards it, so Vimeo receives your IP address and browser details even if you don't play it. We use Vimeo's \u201Cdo not track\u201D setting, so no tracking cookies are set. Legal basis: legitimate interest. See Vimeo's privacy policy: https://vimeo.com/privacy.",
];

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
            <section className="mb-8">
              <h2 className="text-lg md:text-xl font-bold">{VIMEO_TITLE}</h2>
              {VIMEO_PARAGRAPHS.map((text) => (
                <p key={text} className="mt-2 leading-[1.8] text-[clamp(0.85rem,1.3vw,1rem)]">
                  {text}
                </p>
              ))}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
