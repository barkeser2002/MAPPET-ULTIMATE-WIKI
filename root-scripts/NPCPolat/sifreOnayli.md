# NPCPolat.js — sifreOnayli() (satır 341)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreOnayli(c, player)
{
    var st = c.getServer().getStates();
    var k = sifreAnahtar(player);

    if (!st.has(k)) return false;

    return String(st.getString(k)) === sifreJeton(player);
}
```
