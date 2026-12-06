# codemandeath.js — titleGonder() (satır 118)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function titleGonder(p, dakika, kalanSn) {
    if (!HAPIS_CFG.titleGoster) return;
    try {
        p.sendTitleDurations(0, 30, 10);
        p.sendSubtitle("§cKalan Sure: " + sureYazi(kalanSn));
        p.sendTitle("§4§lOldugunuz icin " + dakika + " dk hapistesiniz");
    } catch (e) {}
}
```
