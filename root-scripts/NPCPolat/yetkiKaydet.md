# NPCPolat.js — yetkiKaydet() (satır 82)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiKaydet(c, liste)
{
    c.getServer().getStates().setString(KEY_YETKI, liste.join(";"));
}
```
