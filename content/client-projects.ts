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
  logo?: string
  /** RGB triplet of the client's brand color, light enough to read on navy. */
  accent: string
  shot?: PlatformScreenshotKey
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
  {
    slug: "ana-depot",
    name: "Ana Dépôt",
    url: "https://anadepot.com/",
    host: "anadepot.com",
    accent: "218 112 82",
    copy: {
      en: {
        tagline: "An online storefront for everyday shopping.",
        description: "A commerce experience where customers can browse products, add items to a cart and complete checkout, with pickup and reservation options.",
        features: ["Product catalogue and category browsing", "Shopping cart and checkout", "Pickup and reservation options"],
        alt: "Ana Dépôt online storefront.",
      },
      fr: {
        tagline: "Une boutique en ligne pour les achats du quotidien.",
        description: "Une expérience de commerce en ligne qui permet de parcourir les produits, de remplir un panier et de passer à la commande, avec des options de retrait et de réservation.",
        features: ["Catalogue de produits et navigation par catégories", "Panier et commande", "Options de retrait et de réservation"],
        alt: "Boutique en ligne Ana Dépôt.",
      },
      "pt-BR": {
        tagline: "Uma loja online para as compras do dia a dia.",
        description: "Uma experiência de comércio online para explorar produtos, adicionar itens ao carrinho e finalizar o pedido, com opções de retirada e reserva.",
        features: ["Catálogo de produtos e navegação por categorias", "Carrinho e finalização do pedido", "Opções de retirada e reserva"],
        alt: "Loja online Ana Dépôt.",
      },
      es: {
        tagline: "Una tienda en línea para las compras cotidianas.",
        description: "Una experiencia de comercio en línea para explorar productos, añadir artículos al carrito y finalizar la compra, con opciones de recogida y reserva.",
        features: ["Catálogo de productos y navegación por categorías", "Carrito y proceso de compra", "Opciones de recogida y reserva"],
        alt: "Tienda en línea Ana Dépôt.",
      },
    },
  },
]
