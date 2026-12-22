# uzaytasi.js — kutu() (satır 1544)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutu(B, id, x, y, w, maks, ilk)
{
    var d = sg(B, "uzd_" + id);
    var t = B.ui.textbox(d !== "" ? d : (ilk || ""), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}
```
