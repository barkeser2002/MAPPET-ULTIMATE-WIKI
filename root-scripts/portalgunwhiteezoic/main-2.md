# portalgunwhiteezoic.js — main() (satır 8)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    if (!portalReady(world, first)) {
        player.sendActionBar("§eA noktası kapalı veya yüklü değil. A noktasına yaklaş.");
        return;
    }

    data.a = first;
    data.b = point;
    data.step = 0;
    data.pending = null;
    data.token = String(Java.type("java.util.UUID").randomUUID());

    savePortalData(player, data);
    runPortalPair(c, player, data.token);
    portalFlash(world, point);
    openPortalMenu(c, player, data);
}
```
