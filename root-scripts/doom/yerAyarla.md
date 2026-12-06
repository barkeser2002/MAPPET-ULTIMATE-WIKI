# doom.js — yerAyarla() (satır 1368)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ayak konumunu, ayak ve bas hizasi bos olana kadar yukari iter
function yerAyarla(w, q)
{
    for (var i = 0; i < 4; i++)
    {
        if (!dolu(w, q.x, q.y, q.z) && !dolu(w, q.x, q.y + 1, q.z)) return q;

        q.y = Math.floor(q.y) + 1;
    }

    return q;
}
```
