# Örnek: Sudoku

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](sudoku-3.md) · [sonraki](sudoku-5.md)

## Kod (devam)

```javascript
function ciz(ctx, s)
{
    var g = ctx.get("tahta"), secili = s.t[s.sec], i, bos = 0;

    g.removeAll();
    g.rect(0, 0, T, T, 0xff5b6478);          // kalın çizgilerin rengi

    for (i = 0; i < 81; i++)
    {
        var x = i % 9, y = Math.floor(i / 9), n = s.t[i], ayni = n !== 0 && n === secili;

        // 3x3 sınırlarında bir piksel fazla boşluk kalır
        g.rect(x * KARE + (x % 3 === 0 ? 2 : 1), y * KARE + (y % 3 === 0 ? 2 : 1), KARE - (x % 3 === 0 ? 2 : 1), KARE - (y % 3 === 0 ? 2 : 1),
            i === s.sec ? 0xff2f6fde : (ayni ? 0xff2a4a7f : 0xff20242d));

        if (n === 0) { bos++; continue; }

        g.text(String(n), x * KARE + 11, y * KARE + 6, cakisir(s.t, i) ? 0xffff6b60 : (s.sabit[i] ? 0xffaab2c4 : 0xffffffff), 0.5, 0);
    }

    ctx.get("bilgi").label("Boş: " + bos);
}
```
