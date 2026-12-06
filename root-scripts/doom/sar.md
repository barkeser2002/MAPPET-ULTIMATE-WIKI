# doom.js — sar() (satır 3408)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Metni "px" piksele sigacak satirlara boler
function sar(metin, px)
{
    var kelime = String(metin).split(" ");
    var satir = [], s = "";

    for (var i = 0; i < kelime.length; i++)
    {
        var dene = s.length > 0 ? s + " " + kelime[i] : kelime[i];

        if (s.length > 0 && genislik(dene) > px)
        {
            satir.push(s);
            s = kelime[i];
        }
        else s = dene;
    }

    if (s.length > 0) satir.push(s);

    return satir;
}
```
