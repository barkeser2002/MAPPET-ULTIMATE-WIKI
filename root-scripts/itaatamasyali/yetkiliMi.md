# itaatamasyali.js — yetkiliMi() (satır 60)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(player)
{
    if (YETKILILER.length === 0) return true;

    return YETKILILER.indexOf(String(player.getName()).toLowerCase()) >= 0;
}
```
