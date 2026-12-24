import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center bg-ivory-50">
      <Container className="py-24 text-center">
        <p className="kicker text-accent-600">
          <Compass aria-hidden className="mr-2 inline size-4 align-[-0.15em]" />
          Error 404
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-navy-950 sm:text-5xl">
          This page took a wrong turn.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-navy-600">
          The page you were looking for doesn&apos;t exist — or moved with one
          of our programme updates.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-edge bg-navy-950 px-6 py-3 font-heading text-[0.9rem] font-semibold text-ivory-50 transition-colors hover:bg-accent-600"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Back to Home
          </Link>
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 rounded-edge border border-navy-200 px-6 py-3 font-heading text-[0.9rem] font-semibold text-navy-900 transition-colors hover:border-navy-900"
          >
            Browse Programmes
          </Link>
        </div>
      </Container>
    </div>
  );
}
