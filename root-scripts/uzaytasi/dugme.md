# uzaytasi.js — dugme() (satır 1532)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugme(B, t, id, x, y, w, h, rgb, ipucu)
{
    var b = B.ui.button(t).id(id);

    yer(b, x, y, w, h);

    if (rgb !== undefined && rgb !== null) b.background(rgb);
    if (ipucu) b.tooltip(ipucu, 1);

    return b;
}
```
