# athenarpmerkezi2.js — displayOf() (satır 311)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gorunen ad: rol haritasi kucuk harf tuttugu icin cevrimici oyuncudan gercek adi bulmaya calisir
function displayOf(c, lname)
{
    var l = playersOf(c);

    for (var i = 0; i < l.length; i++)
    {
        if (lower(l[i].getName()) === lname) return String(l[i].getName());
    }

    return lname;
}
```
