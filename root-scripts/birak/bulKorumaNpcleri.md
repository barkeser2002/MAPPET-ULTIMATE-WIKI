# birak.js — bulKorumaNpcleri() (satır 49)

[← birak.js](index.md) · [← Master](../../wiki.md)

```javascript
function bulKorumaNpcleri(c, player) {
    var pos = player.getPosition();
    var all = [];
    try { all = c.getWorld().getEntities(pos.x, pos.y, pos.z, ARAMA_YARICAPI); }
    catch (e1) { return []; }

    var sonuc = [];
    for (var i = 0; i < all.length; i++) {
        var e = all[i];
        if (!e) continue;

        var npcMu = false;
        try { npcMu = e.isNpc(); } catch (eA) {}
        if (!npcMu) continue;

        var isim = "";
        try { isim = e.getName(); } catch (eB) {}

        if (isim === SOLDIER_NAME) sonuc.push(e);
    }
    return sonuc;
}
```
