# athenaarena.js — attrVal() (satır 278)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function attrVal(f, k)
{
    if (k === "str") return f.atk;
    if (k === "agi") return f.spd;
    if (k === "con") return f.def;
    if (k === "mnd") return 5 + Math.floor(f.lv / 2) + f.tier;

    return 0;
}
```
