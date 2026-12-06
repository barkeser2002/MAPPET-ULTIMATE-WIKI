# codemanmorph.js — boyutDegisti() (satır 475)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  BOYUT DEGISIMI (Forge trigger:
//  net.minecraftforge.fml.common.gameevent.PlayerEvent.PlayerChangedDimensionEvent)
//  Baska evrene gecince morph dustuyse kayitli morph'u geri giydirir.
// =====================================================================
function boyutDegisti(c) {
    var ev = null;
    try { ev = c.getValue("event"); } catch (e) {}
    if (!ev) return;
    var p = null;
    try { p = mappet.getMappetEntity(ev.player); } catch (e1) {}
    if (!p || !p.isPlayer()) return;
    var oy = ad(p), kimlik = Date.now() + Math.random();
    KONTROL[oy] = kimlik;
    // istemci yeni boyutu yuklesin diye kisa bekleme
    c.scheduleScript(10, function (ev2) {
        if (KONTROL[oy] !== kimlik) return;
        delete KONTROL[oy];
        var pl = null;
        try { pl = ev2.getServer().getPlayer(oy); } catch (e2) {}
        if (!pl) return;
        morphGeriYukle(ev2, pl);
        // Mohist: state'ler silindiyse skill tree verisini sunucu yedeginden geri yukle
        try { ev2.executeCommand("mp script exec " + oy + " codemanskilltree.js giris"); } catch (e3) {}
    });
}
```
