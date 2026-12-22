# SuperDuyma.js — oyuncuAl() (satır 136)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// YARDIMCILAR
// ============================================================================
function oyuncuAl(c) {
    var p = null;
    try { p = c.getSubject(); } catch (e) {}
    if (!p) return null;
    try { if (!p.isPlayer()) return null; } catch (e2) { return null; }
    return p;
}
```
