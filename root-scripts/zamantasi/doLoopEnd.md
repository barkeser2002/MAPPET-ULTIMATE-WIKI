# zamantasi.js — doLoopEnd() (satır 1220)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function doLoopEnd(c, s, st)
{
    var n = 0;

    for (var i = loops.length - 1; i >= 0; i--)
    {
        if (loops[i].owner === s.getName())
        {
            endLoop(loops[i]);
            loops.splice(i, 1);
            n++;
        }
    }

    return n > 0 ? n + " döngü sonlandırıldı." : "Aktif döngü yok.";
}
```
