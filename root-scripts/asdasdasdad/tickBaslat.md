# asdasdasdad.js — tickBaslat() (satır 285)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function tickBaslat(c) {
    if (simdi() - Number(SS(c).getNumber("kr_tick_t")) > 1500) {
        SS(c).setNumber("kr_tick_t", simdi());
        c.scheduleScript("krTick", AYAR.tickGecikme);
    }
}
```
