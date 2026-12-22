# IstanbulBeyefendisi.js — eslestir() (satır 138)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  SNBT AYRISTIRMA (morph metnindeki CustomPose blogunu okuyup yeniden yazar)
// ---------------------------------------------------
function eslestir(s, bas)
{
    var d = 0;
    var tirnak = false;

    for (var i = bas; i < s.length; i++)
    {
        var ch = s.charAt(i);

        if (tirnak)
        {
            if (ch === "\\") i++;
            else if (ch === "\"") tirnak = false;

            continue;
        }

        if (ch === "\"")
        {
            tirnak = true;
            continue;
        }

        if (ch === "{") d++;
        else if (ch === "}")
        {
            d--;

            if (d === 0) return i;
        }
    }

    return -1;
}
```
