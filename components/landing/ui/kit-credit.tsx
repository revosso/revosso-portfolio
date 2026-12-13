import { cn } from "@/lib/utils"

const COMMONS_LICENSE = "https://creativecommons.org/licenses/by-sa/4.0/"

/** The kit photos are CC BY-SA: both authors, the license and the fact that we edited them must stay visible. */
export function KitCredit({ template, newTabLabel, className }: { template: string; newTabLabel: string; className?: string }) {
  const links: Record<string, { text: string; href: string }> = {
    "{till}": { text: "Commuserv", href: "https://commons.wikimedia.org/wiki/File:Ipadpos.jpg" },
    "{scanner}": { text: "Deepakesy", href: "https://commons.wikimedia.org/wiki/File:ESYPOS_Barcode_Scanner.jpg" },
    "{license}": { text: "CC BY-SA 4.0", href: COMMONS_LICENSE },
  }
  return (
    <p className={cn("text-sm text-rv-muted", className)}>
      {template.split(/(\{\w+\})/).map((part, index) => {
        const link = links[part]
        if (!link) return part
        return (
          <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-rv-text">
            {link.text}
            <span className="sr-only"> {newTabLabel}</span>
          </a>
        )
      })}
    </p>
  )
}
