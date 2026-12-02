// Legal company details (art. 3:15d BW). Values marked TODO are pending from the client.
const LEGAL = {
  name: "Now for Next B.V.",
  tradeName: "Now for Nxt",
  kvk: "89643852",
  vat: "[VAT number to follow]", // TODO: btw-id from client
  address: "van der Leelaan 13, 3941 RN Doorn", // main establishment per KvK
  email: "info@nowfornext.org",
  privacyHref: "#", // TODO: privacy statement URL/page
};

const Footer: React.FC = () => (
  <footer className="w-full bg-[#FEFEFE] text-[#171717] px-4 xl:px-6 py-6 font-['Helvetica_Neue',_Helvetica,_Arial,_sans-serif] text-xs leading-relaxed">
    <div className="max-w-[1400px] mx-auto flex flex-col gap-1 md:flex-row md:flex-wrap md:items-center md:gap-x-6">
      <span className="font-semibold">
        {LEGAL.name} (trading as {LEGAL.tradeName})
      </span>
      <span>Chamber of Commerce (KvK): {LEGAL.kvk}</span>
      <span>VAT: {LEGAL.vat}</span>
      <span>{LEGAL.address}</span>
      <a className="underline" href={`mailto:${LEGAL.email}`}>
        {LEGAL.email}
      </a>
      <a className="underline md:ml-auto" href={LEGAL.privacyHref}>
        Privacy statement
      </a>
    </div>
  </footer>
);

export default Footer;
