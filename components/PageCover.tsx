import Image from "next/image";
import type { ReactNode } from "react";

// A page opening for the thank-you pages: `children` centred on a frosted card over a photo that runs up
// behind the header (its <main> carries data-dark-hero) and melts into the page at its foot, as the
// banners do.
export default function PageCover({ image, children }: { image: string; children: ReactNode }) {
  return (
    <section className="relative isolate -mt-header overflow-hidden bg-background">
      <Image src={image} alt="" fill preload sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-black/60 to-transparent to-40%" />

      <div className="container-fill flex justify-center pt-[calc(var(--spacing-header)+3rem)] pb-16 sm:pt-[calc(var(--spacing-header)+4rem)] sm:pb-24">
        <div className="w-full max-w-xl rounded-3xl border border-line-strong bg-background px-6 py-10 text-center sm:px-12 sm:py-14">
          {children}
        </div>
      </div>
    </section>
  );
}
