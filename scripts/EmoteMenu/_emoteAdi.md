# EmoteMenu.js — _emoteAdi() (satır 65)

[← EmoteMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function _emoteAdi(idx)
{
    var isimler = ["Otur","Yat","Kalk","İşaret","???","???","???","???","???","???","???","???"];
    if (idx >= 0 && idx < isimler.length) return isimler[idx];
    return "?";
}
```
