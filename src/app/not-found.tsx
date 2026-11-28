import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Page not found · ${site.name}`,
};

// Any unknown URL. Same type scale as the rest of the site, one way back.
export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-32 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-none font-medium tracking-tighter text-balance">
        This page doesn’t exist.
      </h1>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-5")}>
        Back to {site.name}
      </Link>
    </main>
  );
}
