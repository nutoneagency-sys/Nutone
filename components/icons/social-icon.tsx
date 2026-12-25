import { Mail } from "lucide-react";
import type { FooterSocialId } from "@/lib/footer";
import { GithubIcon } from "./github-icon";
import { LinkedinIcon } from "./linkedin-icon";
import { XIcon } from "./x-icon";
import { YoutubeIcon } from "./youtube-icon";

export interface SocialIconProps {
  name: FooterSocialId;
  size?: number;
}

export function SocialIcon({ name, size = 16 }: SocialIconProps) {
  switch (name) {
    case "linkedin":
      return <LinkedinIcon size={size} />;
    case "x":
      return <XIcon size={Math.max(13, size - 1)} />;
    case "github":
      return <GithubIcon size={size} />;
    case "youtube":
      return <YoutubeIcon size={size} />;
    case "email":
      return <Mail size={size} strokeWidth={1.75} aria-hidden="true" />;
  }
}
