# SyntaxCollapse.js — kaos() (satır 77)

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaos(w, p, cx, cy, cz, hasar, itme)
{
    var l = w.getEntities(cx, cy, cz, YARICAP);

    for (var i = 0; i < l.size(); i++)
    {
        var e = l.get(i);

        if (e.isSame(p)) { continue; }

        if (hasar > 0) { e.damage(hasar); }

        var a = Math.random() * Math.PI * 2;

        e.addMotion(Math.cos(a) * itme, 0.4 + Math.random() * itme * 0.5, Math.sin(a) * itme);
    }
}
```
