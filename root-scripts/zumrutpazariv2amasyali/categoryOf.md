# zumrutpazariv2amasyali.js — categoryOf() (satır 146)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function categoryOf(id)
{
    var d = String(id).replace("minecraft:", "").toLowerCase();

    if (/sword|bow|crossbow|trident|shield/.test(d)) return "w";
    if (/helmet|chestplate|leggings|boots|elytra/.test(d)) return "a";
    if (/pickaxe|axe|shovel|hoe|shears|fishing_rod|flint_and_steel/.test(d)) return "t";
    if (/apple|bread|beef|pork|mutton|chicken|rabbit|fish|cod|salmon|carrot|potato|melon|cookie|cake|pie|stew|soup|beetroot|steak|chorus_fruit/.test(d)) return "f";
    if (/_block$|stone|dirt|log|planks|glass|sand|gravel|wool|brick|ore$|obsidian|cobble|slab|stairs|terracotta|concrete|clay|grass|leaves/.test(d)) return "b";

    return "o";
}
```
