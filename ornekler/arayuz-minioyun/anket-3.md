# Örnek: Canlı anket

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](anket-2.md) · [sonraki](anket-4.md)

## Kod (devam)

```javascript
function sonucCiz(g, sayilar, secim)
{
    var toplam = 0, i;

    for (i = 0; i < sayilar.length; i++) toplam += sayilar[i];

    g.removeAll();

    for (i = 0; i < sayilar.length; i++)
    {
        var y = 32 + i * SATIR;
        var oran = toplam > 0 ? sayilar[i] / toplam : 0;
        var boy = secim > 0 ? W - 20 : W - 76;       // oydan sonra çubuk düğmenin yerini de kaplar

        g.rect(10, y, boy, 22, 0xff232a38);

        if (secim > 0 && oran > 0) g.rect(10, y, Math.round(boy * oran), 22, (RENK[i % RENK.length] & 0xffffff) | (0x70 << 24));

        g.text((secim === i + 1 ? "§l> " : "") + ANKET.secenek[i], 16, y + 7, 0xffffffff);

        if (secim > 0) g.text("%" + Math.round(oran * 100) + " §7(" + sayilar[i] + ")", W - 16, y + 7, 0xffffffff, 1, 0);
    }

    g.text(secim > 0 ? "Toplam " + toplam + " oy" : "Sonuçlar oy verince görünür", W / 2, H - 18, 0xff8a93a6, 0.5, 0);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("oy_") !== 0 || oyu(p) > 0) return;      // ikinci oy sayılmaz

    var i = Number(son.substring(3));

    if (!ANKET.secenek[i]) return;

    c.getServer().getStates().add("anket." + ANKET.no + "." + i, 1);
    p.getStates().setNumber("anket." + ANKET.no, i + 1);
    p.playStaticSound("minecraft:entity.experience_orb.pickup", 0.6, 1.2);

    for (var k = 0; k < ANKET.secenek.length; k++) ctx.get("oy_" + k).visible(false);

    herkesiYenile(c);
}
```
