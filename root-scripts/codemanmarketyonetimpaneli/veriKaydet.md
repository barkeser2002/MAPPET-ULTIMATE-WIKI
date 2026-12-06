# codemanmarketyonetimpaneli.js — veriKaydet() (satır 128)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriKaydet(c, veri) {
    try { c.getServer().getStates().setString(PANEL_CFG.kayitAnahtari, JSON.stringify(veri)); return true; } catch (e) { return false; }
}
```
