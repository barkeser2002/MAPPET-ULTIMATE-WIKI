# codemanskilltree.js — dugumRenk() (satır 871)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugumRenk(n) {
    if (n.tur === "skill") return DALLAR[n.dal].col;
    if (n.tur === "ult") return TEMA.altin;
    if (n.tur === "apex") return TEMA.altin2;
    return TEMA.beyaz;
}
```
