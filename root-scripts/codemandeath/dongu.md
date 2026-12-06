# codemandeath.js — dongu() (satır 186)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function dongu(c, oyuncu, kimlik) {
    try {
        c.scheduleScript(HAPIS_CFG.kilitKontrolTick, function (ev) { adim(ev, oyuncu, kimlik); });
    } catch (e) {
        delete AKTIF[oyuncu];
    }
}
```
