# arcade.js — curGame() (satır 4048)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
function curGame(p)
{
    var v = mappet.get("arc.cur." + nm(p));

    return (v === null || v === undefined) ? "hub" : String(v);
}
```
