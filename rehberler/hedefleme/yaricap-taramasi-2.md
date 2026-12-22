# Rehber: Yarıçap taraması: çevredeki varlıklar

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yaricap-taramasi.md)

Ayrıntılar:

- Mesafe karşılaştırmasında karekök alma; karesiyle karşılaştır (`dx*dx + dy*dy + dz*dz <= r*r`).
- Boyut kontrolünü atlama. Nether'daki oyuncu, koordinatı yakın diye Overworld'deki güçten etkilenmemeli.
- `e.isEntityInRadius(diger, yaricap)` iki varlık arası mesafe kontrolünü tek çağrıda yapar.
- En yakını bulmak için listeyi gezerken en küçük mesafe karesini ve sahibini sakla; sıralamaya gerek yok.

Varlık türleri: `isPlayer()`, `isNPC()` (Mappet NPC'si; eski yazımı `isNpc()`), `isLivingBase()` (can taşıyan her şey), `isItem()` (yerdeki eşya). `amasyalihile.js` içindeki mıknatıs, 6 blok içindeki `isItem()` varlıklarını oyuncuya çeker.

Kaynak scriptler: `sylox.js`, `KaranlikKollar.js`, `States-Polat.js`, `SuperDuyma.js`, `YaziStiliByPolat.js`, `Atrainez.js`
