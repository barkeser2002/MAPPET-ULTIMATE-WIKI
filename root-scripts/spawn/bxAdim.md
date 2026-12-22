# spawn.js — bxAdim() (satır 779)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// patlama kabu\u011fu (animasyon)
function bxAdim(w, rec, tt)
{
    var age = tt - rec.tt0;

    if (age > 14) return false;

    var k = ease(age / 6);
    var r = rec.R * k;
    var n = 60 + Math.round(rec.R * 14);
    var solma = age > 8 ? 1 - (age - 8) / 6 : 1;
    var i;

    for (i = 0; i < n; i++)
    {
        if (Math.random() > solma) continue;

        var a = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));
        var c = i % 5 === 0 ? BEYAZ : (i % 3 === 0 ? KARA : YESIL);

        toz(w, rec.x + Math.sin(ph) * Math.cos(a) * r, rec.y + Math.cos(ph) * r, rec.z + Math.sin(ph) * Math.sin(a) * r, c);
    }

    // yere halka
    if (age < 10)
    {
        for (i = 0; i < 36; i++)
        {
            var ra = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(ra) * r, rec.y - 0.9, rec.z + Math.sin(ra) * r, i % 2 ? YESIL : KOYUYESIL);
        }
    }

    if (age < 4) par(w, "flame", rec.x, rec.y, rec.z, 14, r * 0.35, r * 0.35, r * 0.35, 0.1);

    return true;
}
```
