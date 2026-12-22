# RuhDegistirmePolat.js — aksiyonBar() (satır 70)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function aksiyonBar(c, p, m)
{
    try { c.executeCommand('/title ' + p.getName() + ' actionbar {"text":"' + m + '","color":"light_purple"}'); } catch (err) {}
}
```
