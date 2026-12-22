# arcade.js — openGame() (satır 4055)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
function openGame(c, p, id)
{
    if (!G[id]) id = "hub";

    mappet.set("arc.cur." + nm(p), id);
    G[id].open(c, p);
}
```
