# doom.js — tusEtiket() (satır 1440)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function tusEtiket(kod)
{
    return TUS_AD[kod] !== undefined ? String(TUS_AD[kod]) : "#" + kod;
}
```
