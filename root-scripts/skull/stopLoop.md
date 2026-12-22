# skull.js — stopLoop() (satır 336)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopLoop(p)
{
    var name = nm(p);
    var L = jget("sk.loop." + name);

    if (!L) return;

    L.tok = (L.tok || 0) + 1;
    L.run = false;
    jset("sk.loop." + name, L);
}
```
