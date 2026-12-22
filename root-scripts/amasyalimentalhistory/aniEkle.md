# amasyalimentalhistory.js — aniEkle() (satır 354)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function aniEkle(c, ad, yil, baslik, yazi, gizli, yazan, sahte)
{
    baslik = temiz(baslik, 40);
    yazi = temiz(yazi, 240);

    if (baslik.length < 3) return "Anıya en az 3 karakterlik bir başlık ver.";
    if (yazi.length < 10) return "Anıyı en az 10 karakterle anlat.";

    yil = Math.max(0, Math.min(500, Math.floor(Number(yil))));

    if (isNaN(yil)) yil = 0;

    var l = anilar(c, ad);

    if (l.length >= AYAR.maxAni) return "En fazla " + AYAR.maxAni + " anı yazılabilir.";

    var m = metaOku(c, ad);

    m.ani += 1;
    metaYaz(c, ad, m);
    l.push({ id: m.ani, yil: yil, baslik: baslik, yazi: yazi, gizli: Math.max(1, Math.min(3, Number(gizli) || 1)), yazan: String(yazan), t: simdi(), sahte: !!sahte, bast: false });
    aniYaz(c, ad, l);

    return "";
}
```
