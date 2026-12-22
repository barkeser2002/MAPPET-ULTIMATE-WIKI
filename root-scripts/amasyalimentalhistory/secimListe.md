# amasyalimentalhistory.js — secimListe() (satır 1291)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function secimListe(B, id, vals, x, y, w, h)
{
    var sec = ilkKelime(sg(B, "mhs_" + id));
    var idx = 0;

    for (var i = 0; i < vals.length; i++) if (ilkKelime(vals[i]) === sec) idx = i;

    var l = B.ui.stringList(vals.length > 0 ? vals : ["(boş)"], idx).id(id);

    yer(l, x, y, w, h);
    l.background();

    return vals.length > 0 ? idx : -1;
}
```
