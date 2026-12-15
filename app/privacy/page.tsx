import LegalLayout, { H2, P, UL, LI } from "../components/LegalLayout";

export const metadata = {
  title: "Privacy Policy — PayVerify",
  description: "How PayVerify, a product of The Bridge-Works Ltd, collects and protects your data.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="15 December 2026">
      <P>{"This Privacy Policy explains how The Bridge-Works Ltd (“PayVerify”, “we”, “us”) collects, uses and protects personal information when you use the PayVerify website and services. We are committed to handling your data lawfully and transparently, in line with the Nigeria Data Protection Act, 2023 (NDPA) and other applicable laws."}</P>

      <H2>{"1. Information we collect"}</H2>
      <UL>
        <LI>{"Merchant verification information: business name, CAC/RC number, TIN, BVN, bank-account details and ownership information used to verify a merchant."}</LI>
        <LI>{"Contact information: name, email address, phone number and role."}</LI>
        <LI>{"Usage and device information: pages visited, actions taken, and technical data such as IP address and browser type."}</LI>
        <LI>{"Transaction metadata: references, amounts and verification or confirmation status. We do not collect or hold the funds themselves."}</LI>
      </UL>

      <H2>{"2. How we use your information"}</H2>
      <UL>
        <LI>{"To verify merchants and the destination account for a payment."}</LI>
        <LI>{"To confirm that a payment has been received, and to provide the merchant dashboard and audit trail."}</LI>
        <LI>{"To prevent and detect fraud and misuse."}</LI>
        <LI>{"To operate, maintain and improve the Service."}</LI>
        <LI>{"To meet legal, regulatory and reporting obligations."}</LI>
      </UL>

      <H2>{"3. Legal basis"}</H2>
      <P>{"We process personal data on the basis of your consent, the performance of a contract, our legitimate interest in preventing fraud, and compliance with legal obligations, as recognised under the NDPA."}</P>

      <H2>{"4. Sharing your information"}</H2>
      <P>{"We share information only as necessary: with banks, verification and identity providers, and technology partners who help deliver the Service under appropriate agreements; and with regulators, law-enforcement agencies or courts where required by law. We do not sell your personal data."}</P>
      <P>{"International transfers: some of our service providers (for example, website hosting and email delivery) operate outside Nigeria, which may involve transferring personal data abroad. Where this happens, we take steps to ensure your data stays protected in line with the NDPA, including using providers that offer adequate safeguards."}</P>

      <H2>{"5. Data retention"}</H2>
      <P>{"We keep personal data only for as long as needed to provide the Service and to meet legal, tax and regulatory requirements, after which it is securely deleted or anonymised."}</P>

      <H2>{"6. Security"}</H2>
      <P>{"We apply appropriate technical and organisational measures to protect personal data. No method of transmission or storage is completely secure, but we work to protect your information and to respond promptly to any incident."}</P>

      <H2>{"7. Your rights"}</H2>
      <P>{"Subject to the NDPA, you may request access to, correction of, or deletion of your personal data, object to certain processing, or withdraw consent. To exercise these rights, email hello@payverify.ng."}</P>

      <H2>{"8. Cookies"}</H2>
      <P>{"Our website may use essential and analytics cookies to operate the site and understand usage. You can control cookies through your browser settings."}</P>

      <H2>{"9. Changes"}</H2>
      <P>{"We may update this policy from time to time. The “Last updated” date above shows the latest version."}</P>

      <H2>{"10. Contact"}</H2>
      <P>{"The Bridge-Works Ltd, Lagos, Nigeria. Email: hello@payverify.ng."}</P>
    </LegalLayout>
  );
}
