# SuperDuyma.js — mesajiIlet() (satır 88)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// MESAJI, MENZILDEKI GUC SAHIPLERINE ILET
// ============================================================================
function mesajiIlet(c, konusan, mesaj) {
    var world = c.getWorld();
    var pos = null;
    try { pos = konusan.getPosition(); } catch (e0) {}
    if (!pos) return;

    var liste = null;
    try { liste = world.getEntities(pos.x, pos.y, pos.z, DUYMA.MENZIL + 1); } catch (e1) {}
    if (!liste) return;

    var konusanAd = "";
    try { konusanAd = konusan.getName(); } catch (e2) {}

    var n = listeBoyut(liste);
    for (var i = 0; i < n; i++) {
        var e = listeAl(liste, i);
        if (!e) continue;

        try { if (!e.isPlayer()) continue; } catch (e3) { continue; }
        if (ayniVarlik(e, konusan)) continue;
        if (!duymaAktifMi(e)) continue;

        var ep = null;
        try { ep = e.getPosition(); } catch (e4) {}
        if (!ep) continue;

        var dx = pos.x - ep.x, dy = pos.y - ep.y, dz = pos.z - ep.z;
        var mesafe = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (mesafe > DUYMA.MENZIL) continue;                                   // 248 blok siniri
        if (DUYMA.NORMAL_SOHBET_MESAFESI > 0 && mesafe <= DUYMA.NORMAL_SOHBET_MESAFESI) continue;

        try {
            e.send(TAG + "§7[§e" + konusanAd + "§7 | " + Math.round(mesafe) + " blok | " + yonAdi(dx, dz) + "] §f" + mesaj);
        } catch (e5) {}
    }
}
```
