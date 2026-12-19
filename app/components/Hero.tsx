
import Link from "next/link";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="bg-slate-950 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl text-center">

        <span className="inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm text-teal-400">
          Welcome to NexaFlow Digital
        </span>

        <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
          We Build Digital Experiences That{" "}
          <span className="text-teal-400">
            Matter.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
          Transform your ideas into powerful digital products.
          We help businesses grow through modern web development,
          creative design and innovative technology.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            href="/contact"
            className="rounded-lg bg-teal-500 px-8 py-4 font-semibold text-slate-950 transition hover:bg-teal-400"
          >
            Get Started
          </Link>

          <Link
            href="/services"
            className="rounded-lg border border-slate-700 px-8 py-4 font-semibold text-white transition hover:border-teal-400 hover:text-teal-400"
          >
            Explore Services
          </Link>

        </div>
<div className="mt-12 flex items-center justify-center gap-3">
  
  <Image
  src="/next.svg"
  alt="Next.js logo"
  width={100}
  height={25}
  className="brightness-0 invert"
/>
  <span className="text-sm text-slate-400">
    Built with Next.js
  </span>
</div>
      </div>
    </section>
  );
}
