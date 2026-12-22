# GravitonCrush.js — ez() (satır 119)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// Alandaki canlilara hasar ve asagi itme (p disinda)
function ez(w, p, cx, cy, cz, r, hasar, asagi)
{
    var l = w.getEntities(cx, cy, cz, r);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        e.addMotion(0, -asagi, 0);
    }
}
```
