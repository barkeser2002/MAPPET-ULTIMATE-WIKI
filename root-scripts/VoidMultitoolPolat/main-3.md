# VoidMultitoolPolat.js — main() (satır 298)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](main-2.md)

```javascript
    c.scheduleScript(TICK_ARALIK, function (ctx)
    {
        kumTick(ctx, ad, kimlik, tarama);
    });

    player.send(BASLANGIC_BLOK
        ? "§aSpectator moduna geçtin. Model blok: §f" + bx + ", " + by + ", " + bz + " §a- kırılıp bir yere konunca oraya ışınlanacaksın ve takip otomatik kapanacak."
        : "§aSpectator moduna geçtin. İlk konulan model bloğuna ışınlanıp GM0'a geçeceksin.");
}
```
