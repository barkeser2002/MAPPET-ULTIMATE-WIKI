# Hector_Tudors.js — title() (satır 390)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

```javascript
function title(p, t, sub) {
    p.sendTitleDurations(2, 24, 8);
    p.sendTitle(t);
    if (sub) p.sendSubtitle(sub);
}
```
