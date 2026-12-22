# athenarpmerkezi2.js — textHeight() (satır 208)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Metni yaklasik satir sayisina gore yukseklige cevirir (ui.text icin)
function textHeight(s, width)
{
    var per = Math.max(10, Math.floor(width / 5.6));
    var lines = 0;
    var parts = String(s).split("\n");

    for (var i = 0; i < parts.length; i++) lines += Math.max(1, Math.ceil(parts[i].length / per));

    return lines * 9 + 3;
}
```
