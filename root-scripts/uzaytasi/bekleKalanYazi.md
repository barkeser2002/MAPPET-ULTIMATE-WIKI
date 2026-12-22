# uzaytasi.js — bekleKalanYazi() (satır 1756)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function bekleKalanYazi(p, ab)
{
    var k = beklemeKalan(p, ab);

    return k > 0 ? " §8" + (Math.ceil(k / 100) / 10) + "s" : "";
}
```
