# Örnek: Sohbet kanalları

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sohbet-kanallari.md) · [sonraki](sohbet-kanallari-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim(), ilk = m.split(/\s+/)[0].toLowerCase(), kanal = KANALLAR[""];

    c.cancel();

    if (ilk.charAt(0) === "!")
    {
        kanal = KANALLAR.hasOwnProperty(ilk) ? KANALLAR[ilk] : null;

        if (!kanal) { p.send("§7Bilinmeyen komut: §f" + ilk); return; }

        m = m.slice(ilk.length).trim();
    }

    if (!m) { p.send("§7Mesajı da yaz: §f" + ilk + " <mesaj>"); return; }

    var satir = kanal.yazi.split("{ad}").join(gorunenAd(p)).split("{m}").join(m);
    var duyan = dagit(c, p, kanal.menzil, satir);

    if (duyan === 0) p.sendActionBar("§8Seni kimse duymadı.");

    // Olay iptal edildiği için konsolda görünmez: buraya yaz
    mappet.getLogger().info("sohbet: " + p.getName() + (kanal === KANALLAR[""] ? ": " : " " + ilk + ": ") + m);
}

// Satırı menzildekilere yollar, konuşan dışında kaç kişinin duyduğunu döndürür (izleyici modundakini saymaz)
function dagit(c, p, menzil, satir)
{
    var hepsi = c.getServer().getAllPlayers(), a = p.getPosition(), sayi = 0;

    for (var i = 0; i < hepsi.size(); i++)
    {
        var q = hepsi.get(i), b = q.getPosition(), dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

        if (menzil >= 0 && (q.getDimension() !== p.getDimension() || dx * dx + dy * dy + dz * dz > menzil * menzil)) continue;

        q.send(satir);

        if (!q.isSame(p) && q.getGameMode() !== 3) sayi++;
    }

    return sayi;
}
```
