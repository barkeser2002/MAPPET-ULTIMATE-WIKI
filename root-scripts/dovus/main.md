# dovus.js — main() (satır 1088)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    if (CONFIG.sahip !== "" && pName(p) !== CONFIG.sahip) {
        try { p.send("§c[Dövüş] Bu script sadece " + CONFIG.sahip + " için."); } catch (e) {}
        return;
    }
    if (gn(p.getStates(), "dv_aktif") === 1) { try { p.send("§c[Dövüş] Zaten bir dövüş sürüyor. Durdurmak için iptal çalıştır."); } catch (e1) {} return; }
    var w = c.getWorld();
    var hedef = hedefBulOyuncu(c, p, w);
    if (!hedef) { try { p.send("§c[Dövüş] Bir oyuncuya bakmalısın (menzil " + CONFIG.menzil + " blok)."); } catch (e2) {} return; }
    if (gn(hedef.getStates(), "dv_aktif") === 1) { try { p.send("§c[Dövüş] Hedef zaten bir dövüşte."); } catch (e3) {} return; }
    dovusBaslat(c, p, hedef, w);
}
```
