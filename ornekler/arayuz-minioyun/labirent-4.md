# Örnek: Labirent

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](labirent-3.md) · [sonraki](labirent-5.md)

## Kod (devam)

```javascript
function ciz(ctx, s)
{
    var g = ctx.get("harita");

    g.removeAll();
    g.rect(0, 0, EN * KARE, BOY * KARE, 0xff0c0f14);

    for (var y = 0; y < BOY; y++)
    {
        for (var x = 0; x < EN; )
        {
            var tur = gorunur(s, x, y) ? s.d[y].charAt(x) : " ", bas = x;

            while (x < EN && (gorunur(s, x, y) ? s.d[y].charAt(x) : " ") === tur) x++;       // yan yana aynıları birleştir

            if (tur !== " ") g.rect(bas * KARE, y * KARE, (x - bas) * KARE, KARE, tur === "#" ? 0xff3c4a66 : 0xff1a1f29);
        }
    }

    g.rect((EN - 2) * KARE + 2, (BOY - 2) * KARE + 2, KARE - 4, KARE - 4, 0xff45c97a);       // çıkış sisin ardından da görünür
    g.rect(s.x * KARE + 2, s.y * KARE + 2, KARE - 4, KARE - 4, 0xfff0b23c);
    ctx.get("bilgi").label("Adım: " + s.adim);
}
```
