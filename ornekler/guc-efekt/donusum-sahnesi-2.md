# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](donusum-sahnesi.md) · [sonraki](donusum-sahnesi-3.md)

```javascript
var FORM = {};      // oyuncu adı -> { asama: "sahne" ya da "form", bitir: true olunca döngü sonlanır }

function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName()), f = FORM[ad];

    if (f)
    {
        if (f.asama === "form") f.bitir = true;
        return;
    }

    if (!hazirMi(p, "donusum_bekleme", AYAR.bekleme)) return;

    FORM[ad] = { asama: "sahne", bitir: false };
    ses(p.getWorld(), "block.portal.trigger", p.getPosition(), 0.6, 0.7);
    sahne(c, ad, 0);
}

// ---- 1. aşama: güç toplama ----
```
