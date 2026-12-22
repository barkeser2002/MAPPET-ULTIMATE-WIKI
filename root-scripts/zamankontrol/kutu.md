# zamankontrol.js — kutu() (satır 1600)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutu(B, id, x, y, w, maks, ilk)
{
    var d = sg(B, "zsd_" + id);
    var t = B.ui.textbox(d !== "" ? d : (ilk || ""), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}
```
