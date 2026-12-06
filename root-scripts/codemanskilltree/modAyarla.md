# codemanskilltree.js — modAyarla() (satır 608)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function modAyarla(p, ad, deger) {
    try {
        var m = Number(p.getModifier(ad));
        if (isNaN(m)) m = 0;
        if (Math.abs(m - deger) < 0.0001) return;
        if (deger === 0) p.removeModifier(ad);
        else p.setModifier(ad, deger);
    } catch (e) {}
}
```
