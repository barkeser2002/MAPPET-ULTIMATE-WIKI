# zihingucu.js — revealName() (satır 401)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- girisim (okuma / mesaj) ve savunma
function revealName(reader, target, force)
{
    return (force || powerOf(target) >= powerOf(reader)) ? nm(reader) : "Bilinmeyen biri";
}
```
