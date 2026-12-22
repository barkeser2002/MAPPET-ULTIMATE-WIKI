# Örnek: Kelime bul

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kelime-bul-3.md) · [sonraki](kelime-bul-5.md)

## Kod (devam)

```javascript
// Her harf için 0, 1, 2 döner. Önce doğru yerdekiler, sonra kalan harflerden eşleşenler.
function puanla(kelime, tahmin)
{
    var sonuc = [], kalan = [], i;

    for (i = 0; i < BOY; i++)
    {
        var tam = kelime.charAt(i) === tahmin.charAt(i);

        sonuc.push(tam ? 2 : 0);

        if (!tam) kalan.push(kelime.charAt(i));
    }

    for (i = 0; i < BOY; i++)
    {
        var k = sonuc[i] === 2 ? -1 : kalan.indexOf(tahmin.charAt(i));

        if (k >= 0) { sonuc[i] = 1; kalan.splice(k, 1); }
    }

    return sonuc;
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta"), bilinen = {}, y, x;

    g.removeAll();

    for (y = 0; y < HAK; y++)
    {
        var t = s.satir[y] || (y === s.satir.length ? s.yazilan : ""), puan = s.satir[y] ? puanla(s.kelime, t) : null;

        for (x = 0; x < BOY; x++)
        {
            var h = t.charAt(x);

            g.rect(x * 21, y * 21, 19, 19, puan ? (0xff000000 | RENK[puan[x]]) >>> 0 : 0xff20242d);

            if (h !== "") g.text(h, x * 21 + 9, y * 21 + 6, 0xffffffff, 0.5, 0);
            if (puan) bilinen[h] = Math.max(bilinen[h] || 0, puan[x]);
        }
    }

    for (y = 0; y < SATIR.length; y++)
    {
        for (x = 0; x < SATIR[y].length; x++)
        {
            var harf = SATIR[y].charAt(x);

            ctx.get("h_" + harf).background(bilinen[harf] === undefined ? 0x596070 : (bilinen[harf] === 0 ? 0x1c2028 : RENK[bilinen[harf]]));
        }
    }

    if (s.bitti) ctx.get("durum").label(s.satir[s.satir.length - 1] === s.kelime ? "§aBuldun! " + s.satir.length + " / " + HAK : "§cKelime: " + s.kelime);
}
```
