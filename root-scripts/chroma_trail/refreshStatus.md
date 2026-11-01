# chroma_trail.js — refreshStatus() (satır 878)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshStatus(ctx, server, p) {
    setLabel(ctx, "status", statusText(server, p));
    setLabel(ctx, "toggle", toggleText(server, p));
}
```
