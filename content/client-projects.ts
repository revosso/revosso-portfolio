/**
 * Software built for clients. These belong to the client, never to Revosso, so they stay out
 * of `content/products.ts`. To add one, append an entry; the section lays out any number.
 *
 * Only state what the client's live site shows. Leave out traffic, revenue and customer
 * figures, and the scope of our work, until the client has confirmed them in writing.
 */
import type { LandingLocale } from "@/lib/landing-locale"
import type { PlatformScreenshotKey } from "@/lib/platform-screenshots"

type ClientProjectCopy = {
  tagline: string
  description: string
  /** What the client's platform offers, from its live site. */
  features: string[]
  /** Describes `shot`. */
  alt: string
}

export type ClientProject = {
  slug: string
  name: string
  url: string
  host: string
  logo: string
  /** RGB triplet of the client's brand color, light enough to read on navy. */
  accent: string
  shot: PlatformScreenshotKey
  copy: Record<LandingLocale, ClientProjectCopy>
}

export const CLIENT_PROJECTS: readonly ClientProject[] = [
  {
    slug: "cashlakay",
    name: "CashLakay",
    url: "https://cashlakay.com/",
    host: "cashlakay.com",
    logo: "/platforms/logos/cashlakay.png",
    accent: "255 158 102",
    shot: "cashlakay-wallet",
    copy: {
      en: {
        tagline: "A money transfer platform for sending money home.",
        description: "It started with the Haitian diaspora, and also offers a digital wallet and mobile top-up.",
        features: ["Money transfers", "Digital wallet with transaction history", "Mobile top-up"],
        alt: "CashLakay’s digital wallet page, in French, with its multi-currency, storage and transaction history features.",
      },
      fr: {
        tagline: "Une plateforme de transfert pour envoyer de l’argent chez soi.",
        description: "Née pour la diaspora haïtienne, elle propose aussi un portefeuille numérique et la recharge mobile.",
        features: ["Transferts d’argent", "Portefeuille numérique avec historique des transactions", "Recharge mobile"],
        alt: "La page du portefeuille numérique de CashLakay, avec le multi-devises, le stockage et l’historique des transactions.",
      },
      "pt-BR": {
        tagline: "Uma plataforma de transferências para enviar dinheiro para casa.",
        description: "Começou com a diáspora haitiana e também oferece carteira digital e recarga de celular.",
        features: ["Transferências de dinheiro", "Carteira digital com histórico de transações", "Recarga de celular"],
        alt: "A página da carteira digital do CashLakay, em francês, com várias moedas, armazenamento e histórico de transações.",
      },
      es: {
        tagline: "Una plataforma de transferencias para enviar dinero a casa.",
        description: "Empezó con la diáspora haitiana y también ofrece una billetera digital y recargas móviles.",
        features: ["Transferencias de dinero", "Billetera digital con historial de transacciones", "Recargas móviles"],
        alt: "La página de la billetera digital de CashLakay, en francés, con varias divisas, almacenamiento e historial de transacciones.",
      },
    },
  },
]
