import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="container grid place-items-center gap-6 pb-8 pt-6 md:py-10">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
          Convert chat into a website
          <br className="hidden sm:inline" />
          instantly with AI.
        </h1>
        <p className="max-w-[700px] text-lg text-muted-foreground">
          Describe your vision, and our AI agent will build a complete,
          production-ready website for you. No code, no hassle.
        </p>
      </div>
      <div className="flex gap-4">
        <Link href="/dashboard">
          <Button size="lg">Start Now</Button>
        </Link>
      </div>
    </section>
  );
}
