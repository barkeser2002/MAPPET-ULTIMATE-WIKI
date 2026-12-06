# codemanemote.js — handler() (satır 59)

[← codemanemote.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || "");

    if (last === "em_kapat") { p.closeUI(); return; }
    if (last.indexOf("em_") !== 0) return;
    var e = EMOTELAR[Number(last.substring(3))];
    if (!e || !e.olay) return; // bos slot: menu acik kalir

    c.executeCommand("mp event trigger " + p.getName() + " " + e.olay);
    p.closeUI();
}
```
