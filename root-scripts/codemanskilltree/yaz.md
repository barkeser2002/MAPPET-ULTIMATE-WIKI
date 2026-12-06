# codemanskilltree.js — yaz() (satır 845)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function yaz(g, s, x, y, renk, hiza) {
    if (hiza) g.text(String(s), R(x), R(y), renk, hiza, 0);
    else g.text(String(s), R(x), R(y), renk);
}
```
