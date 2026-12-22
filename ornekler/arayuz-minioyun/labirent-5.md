# Örnek: Labirent

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](labirent-4.md) · [sonraki](labirent-6.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    if (String(ctx.getLast()) === "yeni") { main(c); return; }

    var tus = String(ctx.getHotkey() || "");

    if (tus.indexOf("yon_") !== 0 || s.bitti) return;

    var t = TUS[Number(tus.substring(4))], x = s.x + t[1], y = s.y + t[2];

    if (s.d[y].charAt(x) === "#") return;

    // Koridorda düz git: yol ayrımına ya da köşeye kadar tek basış yeter
    do
    {
        s.x = x;
        s.y = y;
        s.adim++;
        x += t[1];
        y += t[2];
    }
    while (s.d[y].charAt(x) === "." && !ayrim(s, t));

    s.bitti = s.x === EN - 2 && s.y === BOY - 2;
    ciz(ctx, s);

    if (s.bitti)
    {
        var sn = Math.round((Date.now() - s.bas) / 100) / 10, st = p.getStates(), rekor = st.getNumber("labirent_rekor");

        if (rekor === 0 || sn < rekor) st.setNumber("labirent_rekor", sn);

        ctx.get("bilgi").label("§aÇıktın! " + s.adim + " adım, " + sn + " sn" + (rekor === 0 || sn < rekor ? " §eRekor" : ""));
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    }

    yaz(ad, s);
}

// Bulunduğu karede yana açılan yol var mı
function ayrim(s, t)
{
    return s.d[s.y + t[1]].charAt(s.x + t[2]) === "." || s.d[s.y - t[1]].charAt(s.x - t[2]) === ".";
}
```
