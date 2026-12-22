# Örnek: Dört taş

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](dort-tas-4.md)

## Kod (devam)

```javascript
function sonucBak(p, ctx, s)
{
    var v = degerle(s.t), yazi = s.dusunuyor ? "Rakip düşünüyor..." : "Sıra sende";

    if (v < -50000) yazi = "§aKazandın!";
    else if (v > 50000) yazi = "§cRakip kazandı";
    else if (s.t.indexOf(0) < 0) yazi = "§eBerabere";

    s.bitti = Math.abs(v) > 50000 || s.t.indexOf(0) < 0;
    ctx.get("bilgi").label(yazi);
    ciz(ctx, s);
    yaz(String(p.getName()), s);
    p.playStaticSound("minecraft:block.wood.place", 0.7, 1.2);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }

    var s = oku(ad);

    if (son.indexOf("s_") !== 0 || s.bitti || s.dusunuyor) return;

    var i = at(s.t, Number(son.substring(2)), 1);

    if (i < 0) return;                       // sütun dolu

    s.son = i;
    s.dusunuyor = true;
    sonucBak(p, ctx, s);

    if (s.bitti) return;

    var jeton = s.jeton;

    c.scheduleScript(10, function (x) { rakip(x, ad, jeton); });
}
```

## Geliştirme fikirleri

- Zorluğu menüden seçtirmek.
- İki oyuncu için [iki kişilik XOX](iki-kisilik-xox.md) düzenini kullanmak.

## İlgili sayfalar

- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Rehber: oyun iskeleti](../../rehberler/oyunlar/oyun-iskeleti.md)
- [Rehber: fareyle tahta oyunu](../../rehberler/oyunlar/fareyle-tahta.md)
