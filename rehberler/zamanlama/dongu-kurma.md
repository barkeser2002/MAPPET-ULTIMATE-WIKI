# Rehber: Döngü kurma: kendini yeniden zamanlama

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongu-kurma-2.md)

Mappet'te `while` ile bekleyen döngü yazılmaz; sunucuyu dondurur. Döngü, işini yapıp kendini bir sonraki tick'e yeniden zamanlayan fonksiyondur.

Kapanışla (isimsiz fonksiyon) yazım:

```javascript
var SURE = 70;   // 3.5 saniye

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    dongu(c, p, 0);
}

function dongu(c, p, tick)
{
    if (tick >= SURE) { bitir(p); return; }   // yeniden zamanlamazsan döngü biter

    efektCiz(c.getWorld(), p.getPosition(), tick);

    c.scheduleScript(1, function (ctx)
    {
        dongu(ctx, p, tick + 1);
    });
}
```

Fonksiyon adı ve `setValue` ile yazım (`bifrost.js`):

```javascript
function main(c)
{
    c.setValue("bifrostTick", 0);
    c.scheduleScript("loopBifrost", 1);
}

function loopBifrost(c)
{
    var p = c.getSubject();

    if (p === null || !p.isPlayer()) return;

    var tick = c.getValue("bifrostTick");

    if (tick === null) tick = 0;
    if (tick >= SURE) return;

    efektCiz(p.getWorld(), p.getPosition(), tick);

    c.setValue("bifrostTick", tick + 1);    // önce değer
    c.scheduleScript("loopBifrost", 1);     // sonra zamanlama
}
```

Her döngüde bulunması gerekenler:

- Bitiş koşulu: süre doldu, oyuncu yok, bayrak kapandı. Koşul fonksiyonun en başında dursun.
- Geçersiz subject kontrolü: oyuncu çıkınca döngü kendiliğinden bitsin.
- Aralık: her tick gerekmiyorsa 2-4 tick'te bir çalış. `hologram2.js` ve `portalyeni.js` görüntüyü `FRAME_TICKS` aralığıyla yeniler ve görüntü süresini aralıktan 2 tick uzun verir; arada boşluk kalmaz.
- Hata olursa durma: gövdeyi `try` içine al, `catch` içinde yeniden zamanlamadan çık.
