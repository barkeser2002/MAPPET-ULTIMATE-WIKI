# doom.js — genislik() (satır 647)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Renk kodlarini saymadan metnin piksel genisligi
function genislik(metin)
{
    var g = 0, kalin = false;

    for (var i = 0; i < metin.length; i++)
    {
        var h = metin.charAt(i);

        if (h === "\u00a7")
        {
            var kod = metin.charAt(i + 1);

            kalin = (kod === "l") ? true : ((kod === "n" || kod === "o" || kod === "m" || kod === "k") ? kalin : false);
            i++;

            continue;
        }

        g += (DAR[h] === undefined ? 6 : DAR[h]) + (kalin ? 1 : 0);
    }

    return g;
}
```
