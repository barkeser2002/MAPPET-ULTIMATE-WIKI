# amasyalimentalhistory.js — arsivListe() (satır 2622)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- kimlik dosyası arşivi (her dosya ayrı state) ----
function arsivListe(c)
{
    var l = jparse(SS(c).getString("mh_arsiv"), []);

    l.sort(function (a, b) { return b.id - a.id; });

    return l;
}
```
