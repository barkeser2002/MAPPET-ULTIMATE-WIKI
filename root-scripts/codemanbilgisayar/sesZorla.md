# codemanbilgisayar.js — sesZorla() (satır 444)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesZorla(p, id, vol, pitch) {
    try { p.playStaticSound(String(id), vol === undefined ? 0.5 : vol, pitch === undefined ? 1.0 : pitch); } catch (e) {}
}
```
