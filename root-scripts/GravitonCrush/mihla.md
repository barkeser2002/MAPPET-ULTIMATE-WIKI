# GravitonCrush.js — mihla() (satır 136)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sadece asagi bastirma (yere mihlama)
function mihla(w, p, cx, cy, cz, r)
{
    var l = w.getEntities(cx, cy, cz, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        e.addMotion(0, -0.9, 0);
    }
}
```
