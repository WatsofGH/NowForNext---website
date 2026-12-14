import Link from "next/link";

// Legal company details (art. 3:15d BW). Values marked TODO are pending from the client.
export const LEGAL = {
  name: "Now for Next B.V.",
  kvk: "89643852",
  vat: "[VAT number to follow]", // TODO: btw-id from client
  address: "van der Leelaan 13, 3941 RN Doorn", // main establishment per KvK
  email: "info@nowfornext.org",
};

const Footer: React.FC = () => (
  <footer className="w-full bg-[#EDEFF2] text-[#1B286B] px-4 xl:px-6 py-6 font-['Helvetica_Neue',_Helvetica,_Arial,_sans-serif] text-xs leading-relaxed">
    <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
      <div className="hidden lg:block" aria-hidden="true" />
      <div className="flex flex-col items-center gap-1 text-center sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
        <span className="font-semibold">{LEGAL.name}</span>
        <span>Chamber of Commerce (KvK): {LEGAL.kvk}</span>
        <span>VAT: {LEGAL.vat}</span>
        <span>{LEGAL.address}</span>
        <a className="underline" href={`mailto:${LEGAL.email}`}>
          {LEGAL.email}
        </a>
        <Link className="underline" href="/privacy">
          Privacy statement
        </Link>
      </div>
      <span className="self-end whitespace-nowrap lg:justify-self-end">
        Developed by{" "}
        <a
          className="watsof-wordmark"
          href="https://watsof.net"
          target="_blank"
          rel="noopener"
        >
          watsof
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
