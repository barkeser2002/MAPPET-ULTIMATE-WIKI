# MercanRey2.js — threatSentence() (satır 524)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function threatSentence(tags, lore)
{
    if (tags.indexOf("spine") >= 0) return "spine gun ile baglama ve hareket kapatma";
    if (tags.indexOf("gm3") >= 0) return "gm3/yok olma ile hedef acisini bozma";
    if (tags.indexOf("dimension") >= 0) return "boyut/evren kapisi ile sahadan cikarma";
    if (tags.indexOf("digital") >= 0) return "data, glitch veya crash temelli bozma";
    if (tags.indexOf("mind") >= 0) return "zihin/irade baskisi ve karar bozma";
    if (tags.indexOf("dismember") >= 0) return "parcalama/uzuv koparma penceresi";
    if (tags.indexOf("knockout") >= 0) return "bayiltma ve pasif birakma";
    if (tags.indexOf("telekinesis") >= 0) return "telekinezi ile havaya alma";

    return lore.plan;
}
```
