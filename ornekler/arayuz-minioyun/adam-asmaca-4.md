# Örnek: Adam asmaca

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](adam-asmaca-3.md)

## Kod (devam)

```javascript
function ciz(ctx, s)
{
    var g = ctx.get("adam");

    g.removeAll();

    for (var i = 0; i < PARCA.length; i++)
    {
        for (var k = 0; k < PARCA[i].length; k++)
        {
            var d = PARCA[i][k];

            g.rect(d[0], d[1], d[2], d[3], i < s.yanlis ? 0xffe5564f : 0xff262c38);
        }
    }

    ctx.get("kelime").label(acik(s));
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), s = oku(p);

    if (son === "yeni") { main(c); return; }
    if (son.indexOf("h_") !== 0 || s.bitti) return;

    var h = HARF[Number(son.substring(2))], isabet = KELIME[s.no][0].indexOf(h) >= 0;

    if (s.harfler.indexOf(h) >= 0) return;

    s.harfler += h;

    if (!isabet) s.yanlis++;

    ctx.get(son).background(isabet ? 0x2f8f5b : 0x5a2b2b).enabled(false);
    p.playStaticSound(isabet ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.5, isabet ? 1.5 : 0.7);

    if (acik(s).indexOf("_") < 0) { s.bitti = true; ctx.get("durum").label("§aKelimeyi buldun!"); }
    else if (s.yanlis >= HAK) { s.bitti = true; ctx.get("durum").label("§cKelime: " + KELIME[s.no][0]); }
    else ctx.get("durum").label("Kalan hak: " + (HAK - s.yanlis));

    ciz(ctx, s);
    yaz(p, s);
}
```

## Geliştirme fikirleri

- Kelimeleri konulara ayırıp konu seçtirmek.
- Bilince ödül, bilmeyince bekleme süresi.

## İlgili sayfalar

- [Rehber: çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Rehber: liste ve geçmiş tutma](../../rehberler/veri-saklama/liste-ve-gecmis.md)
