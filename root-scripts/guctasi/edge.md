# guctasi.js — edge() (satır 949)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function edge(g, x, y, w, h, col, a)
{
    g.rect(x, y, w, 1, C(a, col));
    g.rect(x, y + h - 1, w, 1, C(a, col));
    g.rect(x, y, 1, h, C(a, col));
    g.rect(x + w - 1, y, 1, h, C(a, col));
}
```
