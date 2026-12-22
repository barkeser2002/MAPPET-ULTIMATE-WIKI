# amasyalimentalhistory.js — filmSnapshot() (satır 2162)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function filmSnapshot(c, p)
{
    var st = PS(p);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "" || Number(st.getNumber("mh_tamam")) !== 1) return null;

    var film = filmKareleri(c, ad, oyuncuBul(c, ad), opCap(p));

    return { ad: ad, film: film, kareler: filtreliKareler(film.kareler, metin(st.getString("mh_filtre")) || "hepsi", metin(st.getString("mh_ara"))) };
}
```
