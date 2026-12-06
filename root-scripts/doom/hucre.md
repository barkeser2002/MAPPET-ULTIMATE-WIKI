# doom.js — hucre() (satır 640)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// HUD'da tek yetenek hucresi. Tus etiketi (harf) bossa hazir yetenek enerji renginde, alti cizili yazilir.
function hucre(r, y)
{
    var kalan = kalanBekleme(r, y);
    var on = y.harf ? y.harf + " " : "";

    if (yetAktif(r, y.id))
    {
        var ek = " \u00a7e<";

        if (y.id === "portal") ek = r.portalB ? " \u00a772/2" : " \u00a771/2";
        else if (y.id === "bot") ek = " \u00a77x" + r.botlar.length;

        return "\u00a7e" + on + y.kisa + ek;
    }

    if (kalan > 0) return "\u00a78" + on + y.kisa + " \u00a77" + sureYaz(kalan);
    if (!yeter(r, y.tur, y.bedel)) return "\u00a78" + on + y.ad;
    if (y.harf) return turRenk(y.tur) + y.harf + " \u00a7f" + y.ad;

    return turRenk(y.tur) + "\u00a7n" + y.ad + "\u00a7r";
}
```
