# codemanbilgisayar.js — ses() (satır 438)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(p, id, vol, pitch) {
    try {
        if (!ayarlarAl(p).ses) return;
        p.playStaticSound(String(id), vol === undefined ? 0.35 : vol, pitch === undefined ? 1.0 : pitch);
    } catch (e) {}
}
```
