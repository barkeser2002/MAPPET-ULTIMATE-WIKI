# Örnek: Renk taşması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](renk-tasmasi-2.md)

## Kod (devam)

```javascript
// Sol üstteki bölgeyi yeni renge boyar. Yığın kullanır, kendini çağırmaz.
function boya(t, yeni)
{
    var eski = t[0], yigin = [0];

    if (eski === yeni) return false;

    while (yigin.length > 0)
    {
        var i = yigin.pop(), x = i % N;

        if (t[i] !== eski) continue;

        t[i] = yeni;

        if (x > 0) yigin.push(i - 1);
        if (x < N - 1) yigin.push(i + 1);
        if (i >= N) yigin.push(i - N);
        if (i < N * N - N) yigin.push(i + N);
    }

    return true;
}

function tekRenk(t)
{
    for (var i = 1; i < t.length; i++) if (t[i] !== t[0]) return false;

    return true;
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName());

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }

    var s = oku(ad);

    if (son.indexOf("r_") !== 0 || s.bitti || !boya(s.t, Number(son.substring(2)))) return;

    s.hamle++;
    ciz(ctx, s);
    p.playStaticSound("minecraft:block.slime.place", 0.5, 1 + s.hamle * 0.03);

    if (tekRenk(s.t)) { s.bitti = true; ctx.get("bilgi").label("§aBitirdin! " + s.hamle + " hamle"); }
    else if (s.hamle >= HAK) { s.bitti = true; ctx.get("bilgi").label("§cHamlen bitti"); }

    yaz(ad, s);
}
```

## Geliştirme fikirleri

- Günün tahtası: herkese aynı tahta, en az hamle kazanır.
- Bitince kalan hamle kadar para vermek.

## İlgili sayfalar

- [Rehber: ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md)
- [Rehber: çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Rehber: oyun iskeleti](../../rehberler/oyunlar/oyun-iskeleti.md)
