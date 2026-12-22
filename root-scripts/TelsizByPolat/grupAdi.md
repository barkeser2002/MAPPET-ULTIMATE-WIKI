# TelsizByPolat.js — grupAdi() (satır 217)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu oyuncunun gözünden grubun adı: "Grup 1", "Grup 2"...
function grupAdi(c, isim, gid)
{
    var idx = gruplarim(c, isim).indexOf(String(gid));

    return "Grup " + (idx === -1 ? "?" : (idx + 1));
}
```
