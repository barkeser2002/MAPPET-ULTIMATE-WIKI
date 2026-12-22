# uzaytasi.js — guvenliAra() (satır 372)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// (x,z) çevresinde halkalar halinde güvenli bir yer arar
function guvenliAra(w, x, z, yBas, enUst)
{
    var ofsetler = [[0, 0]];
    var r, k;

    for (r = 4; r <= 24; r += 4) for (k = 0; k < 8; k++) ofsetler.push([Math.round(Math.cos(k * Math.PI / 4) * r), Math.round(Math.sin(k * Math.PI / 4) * r)]);

    for (var i = 0; i < ofsetler.length; i++)
    {
        var y = dikeyGuvenli(w, x + ofsetler[i][0], z + ofsetler[i][1], yBas, enUst);

        if (y !== null) return { x: x + ofsetler[i][0] + 0.5, y: y, z: z + ofsetler[i][1] + 0.5 };
    }

    return null;
}
```
