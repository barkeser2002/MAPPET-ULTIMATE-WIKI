# NPCPolat.js — korunuyor() (satır 793)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu varlığa saldırılmamalı mı?
function korunuyor(player, e)
{
    var n = "";

    try { n = String(e.getName()).toLowerCase(); } catch (err) { return false; }

    var l = beyazListe(player);

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] === n) return true;
    }

    return false;
}
```
