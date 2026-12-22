# YaziStiliByPolat.js — jsonKacis() (satır 224)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SOHBET (Chat tetikleyicisi)
// ---------------------------------------------------
function jsonKacis(t)
{
    return String(t).replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/[\r\n]+/g, " ");
}
```
