# Photo credits

Every photograph on the site is a real, licensed stock photograph. None of them shows Revosso's
team, office, customers or users. The data lives in `lib/photos.ts`; keep both in step.

- Burst license: https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved
- Nappy license (CC0): https://nappy.co/license

| File | Used in | Photographer | License | Source |
| --- | --- | --- | --- | --- |
| `/photos/revofin-kit.webp` | Home, /products and product page: Revofin. Credit shown with the picture. | Commuserv and Deepakesy, Wikimedia Commons | CC BY-SA 4.0. Two product photos on one background: the till with printer and cash drawer (Commuserv) and the scanner (Deepakesy). Backgrounds and brand marks removed, scanner mirrored, shadows added, tablet screen replaced with the real Revo POS demo screen. The edited picture stays under CC BY-SA 4.0. | https://commons.wikimedia.org/wiki/File:Ipadpos.jpg and https://commons.wikimedia.org/wiki/File:ESYPOS_Barcode_Scanner.jpg |
| `/photos/relasyonm-portrait.webp` | Home, /products and Products menu: Relasyonm | alyssasieb, Nappy | CC0 | https://nappy.co/photo/couple%2BzZKKLOBdmFcwXF9rZOTrg |
| `/photos/partner-session.webp` | /about | NappyStock, Nappy | CC0 | https://nappy.co/photo/women-in-office%2BCYYGCTbsEW2C4w8jB4ytW |

## The Revofin equipment picture

`revofin-kit.webp` combines two real product photographs from Wikimedia Commons, both published by
their authors as their own work under CC BY-SA 4.0. That license allows commercial use and editing
on three conditions, which the site must keep meeting:

- name both authors and link the license (`components/landing/ui/kit-credit.tsx`);
- say the picture was edited;
- share the edited picture itself under the same license. It does not extend to the rest of the site.

Revosso does not make this hardware, and compatibility with these exact devices has not been tested.


To add a photo: save it as WebP in `public/photos`, add it to `lib/photos.ts` with alt text in the
four languages, then run `node scripts/resize-platforms.mjs`.
