# codemankasilma.js — main() (satır 264)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) { try { c.send("§cBu menu sadece oyuncular tarafindan acilabilir."); } catch (e) {} return; }
    kaynakMenusuAc(c, p);
}
```
