# NPCPolat.js — listeMetni() (satır 785)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function listeMetni(player)
{
    var l = beyazListe(player);

    return l.length === 0 ? "(Liste boş)" : l.join(", ");
}
```
