# athenaarena.js — curBattle() (satır 620)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function curBattle(st, uid)
{
    var id = curBattleId(st, uid);

    if (id < 1) return null;

    var B = jget(st, NS + "b." + id, null);

    if (!B) { st.reset(NS + "cur." + uid); return null; }

    return B;
}
```
