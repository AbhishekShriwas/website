import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <header className="bg-forest py-4">
        <div className="container-x flex items-center justify-between gap-4">
          <Link href="/" aria-label="Global Roots Agro Venture — home">
            <Logo variant="light" />
          </Link>
          <Link href="/" className="btn btn-ghost min-h-10 px-4">
            <ArrowLeft className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Back to home</span>
          </Link>
        </div>
      </header>
      <main id="main" className="container-x py-16 sm:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow">Legal</p>
          <h1 className="heading-lg mt-5 text-forest">{title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
          <div className="mt-12 space-y-6 leading-relaxed text-charcoal/85 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-forest [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
