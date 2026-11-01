# MercanRey2.js — fearSentence() (satır 557)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function fearSentence(state)
{
    var fears = [];

    if (state.tags.indexOf("locked_items") >= 0) fears.push("kilitli item kaybi degil, kural penceresi");
    if (state.tags.indexOf("gm3") >= 0) fears.push("yok olma penceresinin okunmasi");
    if (state.tags.indexOf("dimension") >= 0) fears.push("boyut kapisinin bozulmasi");
    if (state.tags.indexOf("spine") >= 0) fears.push("spine hattinin baitlenmesi");
    if (state.hpRatio < 0.35) fears.push("uzayan takas");
    if (state.loreId === "unknown") fears.push("kimliginin cozulmesi");

    if (fears.length === 0)
    {
        fears.push("kontrolu kaybetmek");
    }

    return fears.join(", ");
}
```
