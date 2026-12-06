# codemanskilltree.js — noktaliCizgi() (satır 884)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function noktaliCizgi(g, A, B, renk, aralik, boy) {
    var dx = B.x - A.x, dy = B.y - A.y, len = Math.sqrt(dx * dx + dy * dy);
    if (len < 1) return;
    var bas = A.s / 2 + 3, son = len - B.s / 2 - 3;
    for (var d = bas; d <= son; d += aralik) {
        g.rect(R(A.x + dx * d / len - boy / 2), R(A.y + dy * d / len - boy / 2), boy, boy, renk);
    }
}
```
