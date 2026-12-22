# TelekineziByPolat2.js — telekineziAyarla() (satır 201)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function telekineziAyarla(c, uuid, deger)
{
    c.getServer().getStates().setNumber("telekinezi_acik_" + uuid, deger);
}
```
