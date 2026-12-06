# test.js — gridGecerli() (satır 815)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function gridGecerli(g) {
    if (!g || !g.length || g.length !== CONFIG.tuvalH) return false;
    for (var y = 0; y < CONFIG.tuvalH; y++) {
        if (!g[y] || g[y].length !== CONFIG.tuvalW) return false;
    }
    return true;
}
```
