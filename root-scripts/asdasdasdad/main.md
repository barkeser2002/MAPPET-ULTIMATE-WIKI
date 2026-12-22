# asdasdasdad.js — main() (satır 956)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c) {
    try {
        var p = c.getSubject();
        if (p === null || p === undefined || !p.isPlayer()) return;
        if (!sahipMi(p)) { bilgi(p, "Kâbus Paneli'ni sadece " + SAHIPLER.join(", ") + " kullanabilir."); return; }
        arayuzAc(c);
    } catch (err) { hataGoster(c, "main", err); }
}
```
