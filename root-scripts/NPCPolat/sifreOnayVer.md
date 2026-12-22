# NPCPolat.js — sifreOnayVer() (satır 351)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreOnayVer(c, player)
{
    c.getServer().getStates().setString(sifreAnahtar(player), sifreJeton(player));
}
```
