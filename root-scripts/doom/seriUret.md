# doom.js — seriUret() (satır 2403)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function seriUret()
{
    var H = "ABCDEFGHJKLMNPRSTVXZ";

    return H.charAt(Math.floor(Math.random() * H.length)) + H.charAt(Math.floor(Math.random() * H.length))
        + "-" + Math.floor(rnd(1, 10)) + Math.floor(rnd(0, 10));
}
```
