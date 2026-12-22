# guas.js — supermenHandler() (satır 589)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](supermenHandler.md)

```javascript
    if (uygulama && uygulama.basla) uygulama.basla(p);

    c.scheduleScript(1, function(ctx) {
        var pl = ctx.getServer().getPlayer(CONFIG.oyuncu);
        if (!pl) return;

        baslik(pl, "§b§l" + secilen.ad, "§7Guc aktif edildi");
        pl.send("§b[Supermen] §7Secilen guc: §f" + secilen.ad);

        gucDongusu(ctx, i);
    });
}
```
