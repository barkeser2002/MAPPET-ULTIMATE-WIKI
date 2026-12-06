# codemanmarket.js — veriKaydet() (satır 99)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function veriKaydet(c, veri) {
    try { c.getServer().getStates().setString(MARKET_CFG.kayitAnahtari, JSON.stringify(veri)); return true; } catch (e) { return false; }
}
```
