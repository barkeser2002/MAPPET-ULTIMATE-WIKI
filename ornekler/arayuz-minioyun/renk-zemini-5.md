# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](renk-zemini-4.md) · [sonraki](renk-zemini-6.md)

## Kod (devam)

```javascript
// yalniz -1 ise bütün karoları, değilse yalnızca o rengi boyar; ötekiler hava olur
function boya(c, s, yalniz)
{
    var w = dunya(c), durum = [], hava = mappet.createBlockState("minecraft:air", 0);

    for (var i = 0; i < RENK.length; i++) durum.push(mappet.createBlockState(BLOK, RENK[i][0]));

    for (i = 0; i < s.karo.length; i++)
    {
        if (yalniz === s.karo[i]) continue;                  // doğru renk yerinde kalır

        var x = X + (i % KARO) * KARO_BOY, z = Z + Math.floor(i / KARO) * KARO_BOY, son = KARO_BOY - 1;

        w.fill(yalniz < 0 ? durum[s.karo[i]] : hava, x, Y, z, x + son, Y, z + son);
    }
}

// Kalan süreyi gösteren çubuk; süre bitince öteki renkler düşer
function bekle(c, jeton, kalan, tum)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    if (kalan <= 0)
    {
        boya(c, s, s.renk);
        herkese(c, s, function (o) { o.playStaticSound("minecraft:block.glass.break", 0.8, 0.8); });
        dusenler(c, jeton, BOSLUK);
        return;
    }

    var dolu = Math.ceil(kalan * 10 / tum), r = RENK[s.renk], cubuk = "";

    for (var i = 0; i < 10; i++) cubuk += i < dolu ? "■" : "□";

    herkese(c, s, function (o)
    {
        o.sendActionBar(r[2] + r[1] + " " + cubuk + "  §7Kalan §f" + s.oyuncu.length);
        o.playStaticSound("minecraft:block.note.hat", 0.5, 2 - kalan / tum);
    });

    var adim = Math.min(10, kalan);

    c.scheduleScript(adim - 1, function (x) { bekle(x, jeton, kalan - adim, tum); });
}
```
