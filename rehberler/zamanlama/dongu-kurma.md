# Rehber: Döngü kurma: kendini yeniden zamanlama

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dongu-kurma-2.md)

Mappet'te `while` ile bekleyen döngü yazılmaz; sunucuyu dondurur. Döngü, işini yapıp kendini bir sonraki tick'e yeniden zamanlayan fonksiyondur.

Süreye dikkat: zamanlanmış bir fonksiyonun içinden yazılan `scheduleScript(n, ...)` n + 1 tick sonra çalışır. Her tick dönmek için `0`, 20 tick'te bir dönmek için `19` yazılır ([nedeni ve ölçümü](../../ornekler/guc-efekt/dongu-suresi.md)).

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

    c.scheduleScript(0, function (ctx)        // 0 = sonraki tick
    {
        dongu(ctx, p, tick + 1);
    });
}
```

Fonksiyon adı ve `setValue` ile yazım (`bifrost.js` içeride de `1` yazar, bu yüzden 2 tick'te bir döner):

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
    c.scheduleScript("loopBifrost", 0);     // sonra zamanlama
}
```
