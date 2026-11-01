# chroma_trail.js — getClaims() (satır 141)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function getClaims() {
    var m = mappet.get(G_CLAIMS);
    if (m === null || m === undefined) {
        var HashMap = Java.type("java.util.HashMap");   // Mappet-Guard uyarisi vermez
        m = new HashMap();
        mappet.set(G_CLAIMS, m);
    }
    return m;
}
```
