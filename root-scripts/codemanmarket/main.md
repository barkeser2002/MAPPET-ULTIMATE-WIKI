# codemanmarket.js — main() (satır 362)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu menu sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    marketMenusuAc(c, p);
}
```
