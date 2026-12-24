// components/AboutStocko.tsx
import Link from "next/link";

export default function AboutStocko() {
  return (
    <section className="px-4 md:px-8 lg:px-15">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col ">
          <div className="border-b border-line pt-10 md:min-h-[170px]">
            <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl lg:text-4xl xl:text-5xl min-[1400px]:text-[64px]">About Stocko</h2>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-4 py-10 md:min-h-[480px]">
            <p className="max-w-80 font-dmsans text-md leading-snug opacity-75">
              Independent owners running one to four branches don&apos;t need a
              40 tab ERP system with accounting modules
            </p>
            <Link
              href="/signup"
              className="w-fit rounded-xs bg-accent px-6 py-2.5 font-dmsans text-lg font-medium text-black"
            >
              Try it for free
            </Link>
          </div>
        </div>

        <div className="flex flex-col ">
          <div className="hidden border-b border-line md:block md:min-h-[170px]" />

          <div className="border-b border-l border-line lg:px-8 py-5">
            <p className="max-w-160 font-grotesk text-2xl leading-snug ">
              Every pharmacy, cosmetics shop, and mini mart knows the feeling
              pulling a box off the back shelf and realizing it expired three
              weeks ago. We built Stocko so you never have to guess what is
              ageing, what is running low, or which branch needs attention
              first.
            </p>
          </div>

          <div className="flex flex-col  border-l border-line gap-1 lg:px-8 py-5">
            <p className="max-w-160 font-dmsans text-2xl leading-snug tracking-wide opacity-75">
              Independent owners running one to four branches don&apos;t need a
              40 tab ERP system with accounting modules nobody uses. They need
              one simple habit that sticks staff scan or log a delivery once,
              and the system watches the clock from there.
            </p>
            <p className="max-w-160 font-dmsans text-2xl leading-snug tracking-wide opacity-75">
              Before Stocko, the choice was stark expensive enterprise software
              that takes months to set up, or notebooks and Excel sheets that
              nobody remembers to check on a busy Monday morning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}