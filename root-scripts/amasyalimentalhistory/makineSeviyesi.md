# amasyalimentalhistory.js — makineSeviyesi() (satır 251)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function makineSeviyesi(c)
{
    var s = Number(SS(c).getNumber("mh_seviye"));

    return (s >= 1 && s <= 3) ? s : AYAR.makineSeviye;
}
```
