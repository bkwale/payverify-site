import LegalLayout, { H2, P, UL, LI } from "../components/LegalLayout";

export const metadata = {
  title: "Terms & Conditions — PayVerify",
  description: "The terms governing use of PayVerify, a product of The Bridge-Works Ltd.",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" updated="15 December 2026">
      <P>{"Welcome to PayVerify, a product of The Bridge-Works Ltd (“PayVerify”, “we”, “us”). These Terms & Conditions govern your access to and use of the PayVerify website, applications and services (the “Service”). By using the Service, you agree to these terms. If you do not agree, please do not use the Service."}</P>

      <H2>{"1. About the Service"}</H2>
      <P>{"PayVerify is a payment-verification and confirmation layer. We help a customer confirm, before paying, that a payment is going to a business’s official, verified account, and we confirm to the business when a payment has been received."}</P>
      <P>{"PayVerify is not a bank, a payment processor, or a payment service provider. We do not receive, hold, pool, move, or settle customer funds at any time. Payments are made by the customer to the merchant’s own account — through the customer’s chosen bank or wallet, or through a licensed third-party payment provider that settles directly to the merchant — and PayVerify does not take custody of the funds at any point."}</P>

      <H2>{"2. Eligibility and accounts"}</H2>
      <P>{"You must be at least 18 years old and able to form a binding contract. Merchants must provide accurate business and account information and complete our verification checks, which may include CAC, TIN, BVN and bank-account ownership. You are responsible for keeping your login credentials secure and for activity under your account."}</P>

      <H2>{"3. How the Service works"}</H2>
      <UL>
        <LI>{"A verified merchant is issued a QR code or payment instruction tied to their official, verified account and the amount due."}</LI>
        <LI>{"The customer verifies the destination before paying, and pays the merchant directly via their chosen bank or wallet — or through a licensed payment provider that settles directly to the merchant."}</LI>
        <LI>{"PayVerify confirms receipt of the payment and records the transaction for the merchant’s dashboard and audit trail."}</LI>
      </UL>
      <P>{"PayVerify verifies and confirms; it does not route, hold, or settle the money."}</P>

      <H2>{"4. Merchant responsibilities"}</H2>
      <UL>
        <LI>{"Provide accurate, lawful and up-to-date business and bank-account information."}</LI>
        <LI>{"Use the Service only for legitimate commercial transactions."}</LI>
        <LI>{"Comply with applicable laws, including tax, consumer-protection and anti-money-laundering requirements."}</LI>
      </UL>

      <H2>{"5. Fees"}</H2>
      <P>{"Fees for the Service, where applicable, are agreed separately with the merchant or partner institution. PayVerify’s fees are charged for the verification and confirmation service and are not a charge on, or a share of, the payment amount."}</P>

      <H2>{"6. Acceptable use"}</H2>
      <P>{"You agree not to use the Service for any unlawful, fraudulent or abusive purpose, not to misrepresent your identity or account details, and not to interfere with or attempt to compromise the Service or its security."}</P>

      <H2>{"7. Intellectual property"}</H2>
      <P>{"All intellectual property in the Service belongs to The Bridge-Works Ltd. We grant you a limited, non-exclusive, non-transferable right to use the Service in accordance with these terms."}</P>

      <H2>{"8. Disclaimers and limitation of liability"}</H2>
      <P>{'The Service is provided on an "as is" and "as available" basis. PayVerify helps verify payment destinations and confirm receipt, but we do not guarantee that any particular transaction will be free from error or fraud, and we are not a party to the payment itself.'}</P>
      <P>{"To the maximum extent permitted by law, The Bridge-Works Ltd is not liable for indirect or consequential losses, or for funds that a customer pays into an account that was not verified through the Service."}</P>

      <H2>{"9. Suspension and termination"}</H2>
      <P>{"We may suspend or terminate access where these terms are breached, where required by law, or to protect the Service and its users."}</P>

      <H2>{"10. Changes to these terms"}</H2>
      <P>{"We may update these terms from time to time. Material changes will be reflected by an updated “Last updated” date, and continued use of the Service constitutes acceptance of the revised terms."}</P>

      <H2>{"11. Governing law"}</H2>
      <P>{"These terms are governed by the laws of the Federal Republic of Nigeria, and any disputes are subject to the jurisdiction of the Nigerian courts."}</P>

      <H2>{"12. Contact"}</H2>
      <P>{"The Bridge-Works Ltd, Lagos, Nigeria. Email: hello@payverify.ng."}</P>
    </LegalLayout>
  );
}
