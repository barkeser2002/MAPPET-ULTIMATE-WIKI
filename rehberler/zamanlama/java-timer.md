# Rehber: Java Timer ile gerçek zamanlı döngü

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](java-timer-2.md)

`scheduleScript` tick ile sayar. Milisaniye hassasiyetiyle, sunucu tick'inden bağımsız çalışan sayaç için `java.util.Timer` kullanılabilir. Arşivde bu, menü açıkken mana yenileyen ve önizlemedeki karakteri döndüren döngülerde var.

```javascript
var LOOPS = {};   // oyuncu adı -> { timer }   (Unique açık olmalı)

function baslat(c, ad)
{
    durdur(ad);

    var Timer = Java.type("java.util.Timer");
    var TimerTask = Java.type("java.util.TimerTask");
    var timer = new Timer("ManaRegen-" + ad, true);    // true: arka plan iş parçacığı

    LOOPS[ad] = { timer: timer };

    timer.scheduleAtFixedRate(new TimerTask({
        run: function ()
        {
            var server = c.getServer();

            // Timer başka iş parçacığında çalışır: oyun nesnelerine dokunma!
            var ms = server.getMinecraftServer();
            var is = function () { anaIsParcacigi(server, ad); };

            if (typeof ms.func_152344_a === "function") ms.func_152344_a(is);   // sunucudaki ad
            else ms.addScheduledTask(is);                                       // geliştirme ortamı
        }
    }), 1000, 1000);                                   // ilk gecikme, aralık (ms)
}

function anaIsParcacigi(server, ad)
{
    var p = server.getPlayer(ad);
    var ctx = p ? p.getUIContext() : null;

    if (!ctx || ctx.isClosed()) { durdur(ad); return; }

    // ... manayı artır, etiketi güncelle
    ctx.sendToPlayer();
}

function durdur(ad)
{
    var kayit = LOOPS[ad];

    if (kayit) { try { kayit.timer.cancel(); } catch (e) {} delete LOOPS[ad]; }
}
```
