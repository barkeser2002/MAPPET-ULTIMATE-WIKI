# doom.js — listede() (satır 1603)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function listede(liste, e)
{
    for (var i = 0; i < liste.length; i++)
    {
        try { if (liste[i].isSame(e)) return true; } catch (err) {}
    }

    return false;
}
```
