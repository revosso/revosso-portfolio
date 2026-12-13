import type { LandingLocale } from "@/lib/landing-locale"

/**
 * Licensed stock photographs. They set a scene; none of them shows Revosso's team, office or
 * clients, so captions and alt text must not suggest it. Add new sizes with
 * `node scripts/resize-platforms.mjs`.
 */
export type Photo = {
  src: string
  width: number
  height: number
  blurDataURL: string
  /** Shown next to the photo where readers could take it for our customers or users. */
  author: string
  license: string
  source: string
  alt: Record<LandingLocale, string>
}

export const PHOTOS = {
  "partner-session": {
    src: "/photos/partner-session.webp",
    width: 2400,
    height: 1600,
    blurDataURL: "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAABQAgCdASoQAAsABABoJZACdAYtfyp9TyCUxpYA/sqBOVknS8l6ZO+yqAAmlHS9rkagsaVlWybHSuJ2EmChNPeh4KWHZCz1/QZ3ent4B5el79FaDeBjx9257ONw4YhF5rFzwxBtoAA=",
    author: "NappyStock, Nappy",
    license: "CC0",
    source: "https://nappy.co/photo/women-in-office%2BCYYGCTbsEW2C4w8jB4ytW",
    alt: {
      en: "Two colleagues talking through a problem in front of a laptop.",
      fr: "Deux collègues discutent d’un problème devant un ordinateur portable.",
      "pt-BR": "Duas colegas conversam sobre um problema diante de um notebook.",
      es: "Dos colegas conversan sobre un problema frente a un portátil.",
    },
  },
  "relasyonm-portrait": {
    src: "/photos/relasyonm-portrait.webp",
    width: 1600,
    height: 2400,
    blurDataURL: "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAAAwBACdASoQABgAPxFysFAsJqSisAgBgCIJYgCsMoACXpY96ntXfyDNvIAA/mwxLY+9MvLqiWKmoTZBrKRSv81yodsO93XoJBcyCKTvPKcHF/AGq0JjerrJzOErrPrEOlyqn/NX+QpcKt3pwLdFfK7BQZYW1hN1w54fhu3L6wWkEb4BVpPvz5CaryFY/0sWwwzBZiWBbvnQK4ntNOUSiAAA",
    author: "alyssasieb, Nappy",
    license: "CC0",
    source: "https://nappy.co/photo/couple%2BzZKKLOBdmFcwXF9rZOTrg",
    alt: {
      en: "A smiling woman leaning against her partner outdoors.",
      fr: "Une femme souriante appuyée contre son compagnon, en extérieur.",
      "pt-BR": "Uma mulher sorrindo encostada no companheiro, ao ar livre.",
      es: "Una mujer sonriente apoyada en su pareja, al aire libre.",
    },
  },
  "revofin-kit": {
    src: "/photos/revofin-kit.webp",
    width: 2400,
    height: 1502,
    blurDataURL: "data:image/webp;base64,UklGRhoBAABXRUJQVlA4WAoAAAAQAAAADwAACQAAQUxQSJMAAAABgGLb2rLlflJ/ye4/7lA9avMJOMndHRJ0mvsQPLlrp7rzfBcbRERMAJDaWbv6/H53Ww4VAEYoJPnJduh/+vnyKQaF+dB0FcFpCv/K8YobqrJD4b8GHz0N2Vjg+6cYJIVrpbyJ8h1QyK8v+eK0bbwnC/GNkxefJL9YhoQJ/DWl1Exd8NycsM0iqLoKANaCDITaxgIAVlA4IGAAAADQAQCdASoQAAoABABoJZQAAwCRKmLSQAD+z2Uqq+H4u2rHk5atsTzeobqGeHlwxxfxRwwsEe9xfUM/0TSPkqNtJWLrXqAWPcjsD6UfEPJgtRawy76SU+qCrkRS9AE2AAA=",
    author: "Commuserv and Deepakesy, Wikimedia Commons",
    license: "CC BY-SA 4.0. Two product photos on one background: the till with printer and cash drawer (Commuserv) and the scanner (Deepakesy). Backgrounds and brand marks removed, scanner mirrored, shadows added, tablet screen replaced with the real Revo POS demo screen. The edited picture stays under CC BY-SA 4.0.",
    source: "https://commons.wikimedia.org/wiki/File:Ipadpos.jpg",
    alt: {
      en: "Point of sale equipment: a touchscreen terminal running Revo POS, a receipt printer, a metal cash drawer and a barcode scanner on its stand.",
      fr: "Du matériel de caisse : un écran tactile affichant Revo POS, une imprimante à tickets, un tiroir-caisse en métal et un lecteur de codes-barres sur son socle.",
      "pt-BR": "Equipamentos de caixa: um terminal touchscreen com o Revo POS, uma impressora de recibos, uma gaveta de dinheiro de metal e um leitor de código de barras no suporte.",
      es: "Equipo de punto de venta: un terminal táctil con Revo POS, una impresora de recibos, un cajón de efectivo metálico y un lector de códigos de barras en su soporte.",
    },
  },
} as const satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS
