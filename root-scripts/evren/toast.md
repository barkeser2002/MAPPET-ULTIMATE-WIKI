# evren.js — toast() (satır 1187)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function toast(nav, text, color)
{
    nav.toast = { t: text, c: color === undefined ? TH.green : color, ts: now() };
}
```
