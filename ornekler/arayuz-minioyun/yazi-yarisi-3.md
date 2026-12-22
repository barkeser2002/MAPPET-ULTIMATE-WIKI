# Örnek: Yazı yarışı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yazi-yarisi-2.md) · [sonraki](yazi-yarisi-4.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "yeni") { main(c); return; }
    if (son !== "metin" || s.bitti) return;

    var metin = String(ctx.getData().getString("metin")), n = dogruSayisi(s.cumle, metin);

    if (metin.length > s.onceki + 3) { main(c); return; }    // yapıştırma: yeni cümleyle baştan
    if (s.bas === 0) s.bas = Date.now();
    if (metin.length > n && metin.length > s.onceki) s.hata++;       // silerken hata sayma

    s.onceki = metin.length;

    // Yeşil: doğru, kırmızı: yanlış yazılan yer, gri: kalan
    var yanlis = Math.min(s.cumle.length, metin.length);

    ctx.get("cumle").label("§a" + s.cumle.substring(0, n) + "§c" + s.cumle.substring(n, yanlis) + "§7" + s.cumle.substring(Math.max(n, yanlis)));

    var dakika = Math.max(0.5, (Date.now() - s.bas) / 1000) / 60;
    var hiz = Math.round(n / 5 / dakika);    // bir kelime = 5 harf sayılır

    if (metin === s.cumle)
    {
        var puan = Math.max(0, Math.round(100 - s.hata * 100 / s.cumle.length));

        s.bitti = true;
        ctx.get("durum").label("§aBitti! " + hiz + " kelime/dk, doğruluk %" + puan);
        p.playStaticSound("minecraft:entity.player.levelup", 0.8, 1.3);
        rekorYaz(c, ad, hiz);
    }
    else if (s.onceki > 1) ctx.get("durum").label((metin.length > n ? "§cHatayı düzelt" : "Güzel") + "  §7" + hiz + " kelime/dk");

    yaz(ad, s);
}
```
