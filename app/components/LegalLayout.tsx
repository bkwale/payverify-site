import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoFull } from "./Logo";

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold text-gray-900 mt-10 mb-3">{children}</h2>;
}
export function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-600 leading-relaxed mb-4">{children}</p>;
}
export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-600 leading-relaxed">{children}</ul>;
}
export function LI({ children }: { children: React.ReactNode }) {
  return <li>{children}</li>;
}

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" aria-label="PayVerify home">
            <LogoFull />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to site
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {updated}</p>
        <div>{children}</div>

        <div className="mt-14 pt-8 border-t border-gray-100 text-sm text-gray-500">
          <p className="mb-2">PayVerify is a product of The Bridge-Works Ltd (RC 9572531; TIN 2622459975040), Lagos, Nigeria.</p>
          <p>
            Questions? Email{" "}
            <a href="mailto:hello@payverify.ng" className="text-primary hover:underline">hello@payverify.ng</a>.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/aml" className="hover:text-primary transition-colors">AML Policy</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
