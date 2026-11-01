# spectator-auto20s.js — main() (satır 37)

[← spectator-auto20s.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    // Egilerek sag tik = UI ac (sure ayarla)
    if (p.isSneaking()) {
        openUI(c, p);
        return;
    }

    // Normal sag tik = kayitli sure ile direk baslat
    beginEffect(c, p, getSavedDur(p));
}
```
