import LegalLayout, { H2, P, UL, LI } from "../components/LegalLayout";

export const metadata = {
  title: "Anti-Money Laundering (AML) Policy — PayVerify",
  description: "The AML/CFT commitments of PayVerify, a product of The Bridge-Works Ltd.",
};

export default function AmlPage() {
  return (
    <LegalLayout title="Anti-Money Laundering (AML) Policy" updated="15 December 2026">
      <P>{"The Bridge-Works Ltd, the company behind PayVerify, is committed to preventing money laundering, terrorist financing and other financial crime. This policy summarises our approach and aligns with the Money Laundering (Prevention and Prohibition) Act, 2022, and the regulations and guidance of the Central Bank of Nigeria (CBN), the Nigerian Financial Intelligence Unit (NFIU) and other relevant authorities."}</P>

      <H2>{"1. Our role and risk posture"}</H2>
      <P>{"PayVerify is a verification and payment-confirmation layer. We do not receive, hold, pool, move or settle customer funds — payments are made by customers to merchants’ own accounts, either directly or through a licensed third-party payment provider that settles to the merchant. Because we are not in the flow of funds, our money-laundering risk is materially reduced. We nonetheless apply controls appropriate to our role."}</P>

      <H2>{"2. Risk-based approach"}</H2>
      <P>{"We assess and manage financial-crime risk across merchants, transactions and partners, and apply enhanced measures where risk is higher."}</P>

      <H2>{"3. Merchant due diligence (KYC / KYB)"}</H2>
      <P>{"Before a merchant is verified on PayVerify, we carry out business and identity checks, which may include:"}</P>
      <UL>
        <LI>{"Corporate Affairs Commission (CAC) registration."}</LI>
        <LI>{"Tax Identification Number (TIN)."}</LI>
        <LI>{"Bank Verification Number (BVN) and director/owner identification."}</LI>
        <LI>{"Confirmation of bank-account ownership."}</LI>
      </UL>
      <P>{"We do not verify or enable merchants whose details cannot be validated."}</P>

      <H2>{"4. Monitoring and record-keeping"}</H2>
      <P>{"We keep records of verifications and transaction confirmations and retain them for the period required by law. We are putting monitoring in place for unusual patterns consistent with our role as a verification layer."}</P>

      <H2>{"5. Sanctions and screening"}</H2>
      <P>{"We are implementing screening against applicable sanctions and watch-lists, and we will not knowingly facilitate verification for sanctioned or prohibited parties."}</P>

      <H2>{"6. Reporting suspicious activity"}</H2>
      <P>{"Where we identify activity that may indicate money laundering or other financial crime, we will report it to the NFIU and cooperate with the relevant authorities as required by law."}</P>

      <H2>{"7. Responsibility, training and review"}</H2>
      <P>{"Abayomi Ashimi serves as our designated compliance officer, responsible for our AML/CFT compliance. Relevant staff receive appropriate training, and this policy is reviewed periodically and updated as laws, regulations and our business evolve."}</P>

      <H2>{"8. Contact"}</H2>
      <P>{"The Bridge-Works Ltd, Lagos, Nigeria. Email: hello@payverify.ng."}</P>
    </LegalLayout>
  );
}
