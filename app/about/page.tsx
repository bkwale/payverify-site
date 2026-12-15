import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { LogoFull } from "../components/Logo";

export const metadata = {
  title: "About PayVerify — The Bridge-Works Ltd",
  description:
    "PayVerify is a payment-verification and confirmation layer built in Nigeria by The Bridge-Works Ltd.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" aria-label="PayVerify home">
            <LogoFull />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="inline-flex items-center gap-2 bg-primary-light text-primary px-4 py-2 rounded-full text-sm font-medium mb-5">
          <ShieldCheck className="w-4 h-4" />
          About us
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 leading-tight mb-5">
          Payments you can verify. Money you can trace.
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          PayVerify is a payment-verification and confirmation layer built in Nigeria. We help a customer confirm, before they pay, that money is going to a business&apos;s official, verified account &mdash; and we confirm to the business the moment it arrives. We never hold, move, or settle funds.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mt-10 mb-3">What we do</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Each transaction is tied to a verified destination. A merchant is issued a QR code or payment instruction linked to their official, verified account and the amount due. The customer verifies that destination before paying, pays directly through their chosen bank, wallet, or a licensed payment provider, and PayVerify confirms receipt &mdash; giving the business a clean, auditable record of every payment.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mt-10 mb-3">The problem we solve</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Across Nigeria, staff divert customer payments into personal accounts &mdash; &ldquo;the POS is down, just transfer here.&rdquo; The money never reaches the business, and it is often invisible until stock-take or audit. PayVerify removes the discretion where that diversion happens: the customer can only pay a verified destination, and the sale is not confirmed until the money lands in the right account.
        </p>

        <h2 className="text-xl font-bold text-gray-900 mt-10 mb-3">The company</h2>
        <p className="text-gray-600 leading-relaxed mb-5">
          PayVerify is a product of The Bridge-Works Ltd, a technology company registered in Nigeria and based in Lagos.
        </p>
        <dl className="rounded-2xl border border-gray-100 bg-gray-50 p-6 grid sm:grid-cols-2 gap-x-8 gap-y-4 mb-4 text-sm">
          <div>
            <dt className="text-gray-500">Registered name</dt>
            <dd className="font-medium text-gray-900">The Bridge-Works Ltd</dd>
          </div>
          <div>
            <dt className="text-gray-500">RC number</dt>
            <dd className="font-medium text-gray-900">9572531</dd>
          </div>
          <div>
            <dt className="text-gray-500">Tax Identification Number (TIN)</dt>
            <dd className="font-medium text-gray-900">2622459975040</dd>
          </div>
          <div>
            <dt className="text-gray-500">Location</dt>
            <dd className="font-medium text-gray-900">Lagos, Nigeria</dd>
          </div>
        </dl>

        <h2 className="text-xl font-bold text-gray-900 mt-10 mb-3">Our mission</h2>
        <p className="text-gray-600 leading-relaxed mb-10">
          Make every merchant payment verifiable and every naira traceable &mdash; protecting businesses, their customers, and the banks that serve them.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link href="/#contact" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl text-base font-semibold hover:bg-primary-dark transition-colors">
            Get in touch
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 border-2 border-gray-200 text-gray-700 px-6 py-3 rounded-xl text-base font-semibold hover:border-primary hover:text-primary transition-colors">
            Back to home
          </Link>
        </div>

        <div className="mt-14 pt-8 border-t border-gray-100 text-sm text-gray-500">
          <p className="mb-2">PayVerify is a product of The Bridge-Works Ltd (RC 9572531; TIN 2622459975040), Lagos, Nigeria.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/aml" className="hover:text-primary transition-colors">AML Policy</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
