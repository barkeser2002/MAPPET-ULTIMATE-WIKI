# TelekineziByPolat2.js — shiftBasili() (satır 228)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu SHIFT'e (egilme) basili mi?
function shiftBasili(p)
{
    try { return !!p.getMinecraftEntity().func_70093_af(); } catch (e1) {}

    try { return !!p.isSneaking(); } catch (e2) {}

    return false;
}
```
