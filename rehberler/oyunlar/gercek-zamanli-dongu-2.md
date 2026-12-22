# Rehber: Gerçek zamanlı oyun döngüsü

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](gercek-zamanli-dongu.md) · [sonraki](gercek-zamanli-dongu-3.md)

```javascript
function tick(c)
{
    var p = c.getSubject();

    if (!p) { var a = c.getValue("oyunAd"); if (a) p = c.getServer().getPlayer(a); }
    if (!p) return;

    var ad = String(p.getName()), s = yukle(ad);

    if (!s) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || !ctx.get("dyn"))     // menü kapandı: duraklat, döngüyü bitir
    {
        if (s.ph === "play") s.ph = "pause";

        kaydet(ad, s);
        return;
    }

    if (s.ph !== "play") return;

    try
    {
        var ev = {};

        mappet.set("oyun.beat." + ad, p.getWorld().getTotalTime());
        ilerlet(s, ev);
        kaydet(ad, s);

        if (ev.moved || ev.board || ev.hud || ev.over)
        {
            yenile(ctx, s, ev);
            ctx.sendToPlayer();
        }
    }
    catch (err)
    {
        mappet.getLogger().error("oyun hata: " + err);
        return;
    }

    if (s.ph === "play") c.scheduleScript("tick", LOOP - 1);     // içeriden n = n + 1 tick
}
```

Olay nesnesi (`ev`): ilerletme işlevi neyin değiştiğini bayraklarla bildirir. Yenileme yalnızca bayrağı kalkan katmanı çizer; hiçbir bayrak yoksa oyuncuya hiçbir şey gönderilmez. Saniyede 10 tur atan bir döngüde bu, ağ yükünü büyük ölçüde azaltır.

```javascript
function yenile(ctx, s, ev)
{
    if (ev.board) tahtaCiz(ctx.get("board"), s);     // yerleşmiş parçalar: seyrek değişir
    if (ev.moved) hareketliCiz(ctx.get("dyn"), s);   // hareket eden parça: sık değişir
    if (ev.hud) gostergeCiz(ctx.get("hud"), s);
}
```

Sık değişen ve seyrek değişen şeyleri ayrı katmana koymak bu yüzden önemlidir.
