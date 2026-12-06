# codemanbilgisayar.js — arg() (satır 450)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// c.getValue ile yonetici komut verisini oku
function arg(c, k, def) {
    try {
        var v = c.getValue(k);
        if (v !== null && v !== undefined && str(v) !== "") return str(v);
    } catch (e) {}
    return def;
}
```
