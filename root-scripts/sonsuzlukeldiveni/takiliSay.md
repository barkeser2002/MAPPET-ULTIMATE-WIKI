# sonsuzlukeldiveni.js — takiliSay() (satır 271)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function takiliSay(p)
{
    var n = 0;

    for (var i = 0; i < TASLAR.length; i++) if (takili(p, i)) n++;

    return n;
}
```
