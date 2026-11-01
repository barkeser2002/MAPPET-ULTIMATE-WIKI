# chroma_trail.js — sessionId() (satır 124)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function sessionId() {
    var s = mappet.get(G_SES);
    if (s === null || s === undefined) {
        s = now() + "-" + Math.floor(Math.random() * 1000000);
        mappet.set(G_SES, s);
    }
    return String(s);
}
```
