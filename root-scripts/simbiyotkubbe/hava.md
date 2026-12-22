# simbiyotkubbe.js — hava() (satır 474)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// hava: seviyeye g\u00f6re ya\u011fmur / f\u0131rt\u0131na
function hava(c, ayar)
{
    try { c.executeCommand("/weather " + (ayar.dark >= 2 ? "thunder" : "rain") + " 1000000"); } catch (err) { }
}
```
