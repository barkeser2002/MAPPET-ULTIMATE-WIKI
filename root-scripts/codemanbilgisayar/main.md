# codemanbilgisayar.js — main() (satır 4520)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  GIRIS NOKTALARI
// =====================================================================
function main(c) {
    try {
        basla(c);
        var p = c.getSubject();
        if (!p || !p.isPlayer || !p.isPlayer()) { try { p = c.getPlayer(); } catch (e0) {} }
        if (!p) return;
        uiAc(c, p);
    } catch (e) {
        try { c.getSubject().send("§c[AthenaOS] Acilamadi: " + e); } catch (e2) {}
        try { mappet.getLogger().error("[AthenaOS] main: " + e); } catch (e3) {}
    }
}
```
