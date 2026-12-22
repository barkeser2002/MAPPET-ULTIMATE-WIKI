# NPCPolat.js — tamYetkiMetni() (satır 118)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function tamYetkiMetni(c)
{
    var l = tamYetkiListe(c);

    return l.length === 0 ? "(Henüz kimseye tam yetki verilmedi)" : l.join(", ");
}
```
