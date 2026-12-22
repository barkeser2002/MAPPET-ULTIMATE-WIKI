# uzaytasi.js — engelli() (satır 337)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function engelli(w, x, y, z)
{
    try { return w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z)).isOpaque(); } catch (err) { return false; }
}
```
