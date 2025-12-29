import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Facebook, Linkedin, Twitter, Instagram, Github } from "lucide-react"

interface SocialLink {
  name: string
  href: string
  icon: React.ElementType
}

const socialLinks: SocialLink[] = [
  { name: "Facebook", href: "https://facebook.com/yourprofile", icon: Facebook },
  { name: "LinkedIn", href: "https://linkedin.com/in/yourprofile", icon: Linkedin },
  { name: "X (Twitter)", href: "https://x.com/yourprofile", icon: Twitter },
  { name: "Instagram", href: "https://instagram.com/yourprofile", icon: Instagram },
  { name: "GitHub", href: "https://github.com/yourprofile", icon: Github },
]

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {socialLinks.map((link) => (
        <Button key={link.name} variant="ghost" size="icon" asChild>
          <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
            <link.icon className="h-5 w-5" />
            <span className="sr-only">{link.name}</span>
          </Link>
        </Button>
      ))}
    </div>
  )
}
