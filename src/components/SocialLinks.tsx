import { FileText, Mail } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = [
  { label: "GitHub", href: site.links.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.links.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: site.links.email, Icon: Mail },
];

// Row of dark, round icon buttons, then a labelled Resume pill: the resume is
// what recruiters look for, so it shouldn't be a guess between four icons.
// Links come from src/content/site.ts.
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {icons.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "icon-lg" }), "rounded-full")}
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
      <li>
        <a
          href={site.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "lg" }), "rounded-full px-4")}
        >
          <FileText className="size-4" /> Resume
        </a>
      </li>
    </ul>
  );
}
