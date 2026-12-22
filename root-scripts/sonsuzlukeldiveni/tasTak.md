# sonsuzlukeldiveni.js — tasTak() (satır 300)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function tasTak(p, i)
{
    var id = TASLAR[i].id;

    if (!esyaVarMi(p, AYAR.taslarEsya[id])) return false;

    p.getStates().setNumber("ts_t_" + id, 1);

    return true;
}
```
