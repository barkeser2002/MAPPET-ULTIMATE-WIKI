# codemanskilltree.js — atmosfer() (satır 1587)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sekmeye gore arka plandaki hale rengi (yumusak gecis) + dal parcaciklari
function atmosfer(p, sekme) {
    hudParca(p, CFG.hudHale, hudResim("hale", argbInt(0x60, sekmeRenk(sekme)), 20));
    parcacik(p, sekme);
}
```
