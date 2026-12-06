# codemanbilgisayar.js — yenidenAc() (satır 4331)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yenidenAc(c, p) {
    var ad = pName(p);
    try { p.closeUI(); } catch (e) {}
    try {
        c.scheduleScript(2, function (c2) {
            try { basla(c2); var pl = c2.getServer().getPlayer(ad); if (pl) uiAc(c2, pl); } catch (e2) {}
        });
    } catch (e3) {}
}
```
