# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](iki-kisilik-xox-5.md) · [sonraki](iki-kisilik-xox-7.md)

## Kod (devam)

```javascript
function durumYazisi(o, k)
{
    if (!o.bitti) return o.sira === k ? "§aSıra sende (" + ["X", "O"][k] + ")" : "§7Rakibin düşünüyor";
    if (!o.cizgi) return "§eBerabere";

    return o.t[o.cizgi[0]] === k + 1 ? "§aKazandın!" : "§cKaybettin";
}

function tahtaIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());
    var o = odaOku(mappet.get("xox2.oyuncu." + ad));

    if (!ctx || !o) return;

    var ben = o.ad.indexOf(ad), son = String(ctx.getLast() || "");

    if (ctx.isClosed()) { ayril(c, ad, o, ben); return; }

    if (son === "yeni" && o.bitti)
    {
        o.t = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        o.cizgi = null;
        o.bitti = false;
        o.ilk = 1 - o.ilk;                   // her elde öteki başlar
        o.sira = o.ilk;
    }
    else if (son.indexOf("k_") === 0 && !o.bitti && o.sira === ben)
    {
        var i = Number(son.substring(2));

        if (o.t[i] !== 0) return;

        o.t[i] = ben + 1;
        o.cizgi = cizgiBul(o.t);
        o.bitti = o.cizgi !== null || o.t.indexOf(0) < 0;
        o.sira = 1 - ben;

        if (o.cizgi) o.skor[ben]++;
    }
    else return;

    odaYaz(o);
    herkeseCiz(c, o);
}

function cizgiBul(t)
{
    for (var i = 0; i < CIZGI.length; i++)
    {
        var d = CIZGI[i];

        if (t[d[0]] !== 0 && t[d[0]] === t[d[1]] && t[d[1]] === t[d[2]]) return d;
    }

    return null;
}
```
