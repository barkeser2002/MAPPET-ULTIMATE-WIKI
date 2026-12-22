# uzaytasi.js — zemineIndir() (satır 829)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Verilen noktadan aşağı inip zemine oturtur (en fazla 12 blok)
function zemineIndir(w, x, y, z)
{
    var y0 = Math.floor(y);

    for (var k = 0; k < 12; k++)
    {
        if (engelli(w, x, y0 - 1, z)) return y0;

        y0--;
    }

    return Math.floor(y);
}
```
