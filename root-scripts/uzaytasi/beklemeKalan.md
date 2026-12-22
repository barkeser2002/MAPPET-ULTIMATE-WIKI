# uzaytasi.js — beklemeKalan() (satır 273)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function beklemeKalan(p, ab)
{
    var son = ayarSayi(p, "uz_cd_" + ab, 0);

    return Math.max(0, son - simdi());
}
```
