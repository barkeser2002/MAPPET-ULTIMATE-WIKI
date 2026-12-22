# NPCPolat.js — tamYetkiKaydet() (satır 113)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function tamYetkiKaydet(c, liste)
{
    c.getServer().getStates().setString(KEY_TAMYETKI, liste.join(";"));
}
```
