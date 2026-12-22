# TelekineziByPolat2.js — telekineziAcikMi() (satır 194)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ACIK/KAPALI + YARDIMCILAR
// ---------------------------------------------------
function telekineziAcikMi(c, uuid)
{
    var s = c.getServer().getStates();

    return s.has("telekinezi_acik_" + uuid) && s.getNumber("telekinezi_acik_" + uuid) === 1;
}
```
