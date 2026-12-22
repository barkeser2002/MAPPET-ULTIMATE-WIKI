# NPCPolat.js — yetkiMetni() (satır 87)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiMetni(c)
{
    var l = yetkiListe(c);

    return l.length === 0 ? "(Henüz kimse eklenmedi)" : l.join(", ");
}
```
