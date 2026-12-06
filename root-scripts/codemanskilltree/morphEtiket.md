# codemanskilltree.js — morphEtiket() (satır 503)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- Morph cani -------------------------------------------------------
// Metamorph morph degisiminde max cani morph'un Settings.HP degerine gore yeniden
// kurar; attribute modifier'i buna guvenmek morph degisince ek cani kaybettiriyor.
// Bu yuzden morph varken ek can morph'un Settings.HP'sine yazilir (taban + ek),
// morph yokken attribute modifier kullanilir. Taban/ek states'te tutulur.
function morphEtiket(m) {
    try { return mappet.createCompound(String(m.toNBT())); } catch (e) { return null; }
}
```
