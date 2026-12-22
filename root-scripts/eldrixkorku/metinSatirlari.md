# eldrixkorku.js — metinSatirlari() (satır 1872)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function metinSatirlari(metin, varsayilan)
{
    var m = kirp(metin);
    var parcalar = (m === "" ? varsayilan : m).split("|");
    var sonuc = [];

    for (var i = 0; i < parcalar.length; i++)
    {
        var t = uiMetin(kirp(parcalar[i]));

        if (t !== "") sonuc.push(t);
    }

    return sonuc.length > 0 ? sonuc : [uiMetin(varsayilan)];
}
```
