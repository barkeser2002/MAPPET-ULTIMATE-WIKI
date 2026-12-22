# spatial_interference.js — veriOku() (satır 249)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  VERİ: bölgeler (sunucu state'inde tek JSON)
//  Bölge: id, ad, dim, sek ("kure" | "kutu"), x, y, z, r (küre yarıçapı),
//         hx, hy, hz (kutu yarı boyutları), aktif, sid (şiddet 1-5), sik (sıklık 1-5),
//         ekran, ses, kod, titre, bulanti, parc, giris (giriş başlığı)
// ---------------------------------------------------
function veriOku(c)
{
    var v = jsonOku(c.getServer().getStates(), K_VERI, null);

    if (v === null || typeof v !== "object") v = {};

    if (!(v.zonlar instanceof Array)) v.zonlar = [];
    if (v.sayac === undefined) v.sayac = 0;
    if (v.ayar === undefined || v.ayar === null) v.ayar = {};
    if (v.ayar.hafif === undefined) v.ayar.hafif = HAFIF_MOD;
    if (v.ayar.ui === undefined) v.ayar.ui = UI_PARAZIT;

    return v;
}
```
