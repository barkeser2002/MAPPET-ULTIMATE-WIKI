# TelekineziByPolat.js — telekineziAyarla() (satır 276)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function telekineziAyarla(c, uuid, deger)
{
    c.getServer().getStates().setNumber("telekinezi_acik_" + uuid, deger);
}
```
