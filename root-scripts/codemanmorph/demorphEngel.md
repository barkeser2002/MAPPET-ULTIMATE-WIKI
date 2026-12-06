# codemanmorph.js — demorphEngel() (satır 451)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DEMORPH ENGELI (Forge trigger: mchorse.metamorph.api.events.MorphEvent.Pre)
//  Metamorph'un demorph tusu ('.') kayitli skini olan oyuncuda iptal edilir.
//  Mappet ayarlarinda "enable_forge_triggers" acik olmali.
// =====================================================================
function demorphEngel(c) {
    var ev = null;
    try { ev = c.getValue("event"); } catch (e) {}
    if (!ev) return;
    var yeniMorph = null;
    try { yeniMorph = ev.morph; } catch (e1) { return; }
    if (yeniMorph !== null && yeniMorph !== undefined) return; // morph degisimi: karisma
    try { if (String(java.lang.Thread.currentThread().getName()) !== "Server thread") return; } catch (e2) {}
 
    var p = null;
    try { p = mappet.getMappetEntity(ev.player); } catch (e3) {}
    if (!p || !p.isPlayer()) return;
    if (CONFIG.yaraticiDemorphSerbest) { try { if (Number(p.getGameMode()) === 1) return; } catch (e4) {} }
    if (!skinURLGecerli(kayitOku(c, p, false).skin)) return; // kaydi yoksa serbest
 
    c.cancel();
    try { p.sendActionBar("\u00a7cMorph'unu cikaramazsin."); } catch (e5) {}
}
```
