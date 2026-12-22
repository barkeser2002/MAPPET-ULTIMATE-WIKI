# athenastore.js — zamanOnce() (satır 928)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TALEP (fiyat sorma) SİSTEMİ
// ---------------------------------------------------
function zamanOnce(t)
{
    var dk = Math.max(0, Math.round((simdi() - t) / 60000));

    if (dk < 1) return "az önce";
    if (dk < 60) return dk + " dk önce";

    return Math.floor(dk / 60) + " sa önce";
}
```
