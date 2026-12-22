# soldierboy.js — hr2() (satır 770)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// deterministik rastgele (catlak yonleri sabit kalsin)
function hr2(i, tt)
{
    var x = Math.sin(i * 12.9898 + Math.floor(tt / 30) * 78.233) * 43758.5453;

    return x - Math.floor(x);
}
```
