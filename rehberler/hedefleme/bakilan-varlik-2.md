# Rehber: Bakılan varlığı bulma: rayTrace

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bakilan-varlik.md)

- Işın incedir. Uzaktaki ya da hareket eden oyuncuya tam nişan almak zordur; toleranslı seçim için [bakış konisi](bakis-konisi.md) kullan.
- `rayTrace` her varlığı görür. Yalnızca oyuncu istiyorsan `isPlayer()`, canlı istiyorsan `isLivingBase()` ile süz ve kendini `isSame` ile ele.
- Yalnızca blok arıyorsan `rayTraceBlock(mesafe)` varlıkları yok sayar, bkz. [bakılan blok](bakilan-blok.md).

Hedef bulunamadığında oyuncuya neden bir şey olmadığını söyle ("20 blok içinde baktığın bir oyuncu yok"). `arkayatp.js` gibi sessiz kalan scriptlerde bu bilinçli bir tercihtir.

Kaynak scriptler: `arkayatp.js`, `EnventerCalByPolat.js`, `itemcal.js`, `nukleerpat.js`, `DwayneItem.js`
