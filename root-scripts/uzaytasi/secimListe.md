# uzaytasi.js — secimListe() (satır 1568)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// "#id ..." gibi ilk kelimesiyle seçilen liste
function secimListe(B, id, vals, x, y, w, h)
{
    var sec = ilkKelime(sg(B, "uzs_" + id));
    var idx = 0;

    for (var i = 0; i < vals.length; i++) if (ilkKelime(vals[i]) === sec) idx = i;

    var l = B.ui.stringList(vals.length > 0 ? vals : ["(boş)"], idx).id(id);

    yer(l, x, y, w, h);
    l.background();

    return vals.length > 0 ? idx : -1;
}
```
