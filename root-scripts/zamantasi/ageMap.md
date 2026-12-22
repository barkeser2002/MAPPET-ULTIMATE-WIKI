# zamantasi.js — ageMap() (satır 1289)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YAŞLANDIR / GENÇLEŞTİR
// ---------------------------------------------------------------------
function ageMap(id, meta, dir)
{
    if (dir > 0)
    {
        if (id === "minecraft:stone" && meta === 0) return { id: "minecraft:cobblestone", meta: 0 };
        if (id === "minecraft:cobblestone") return { id: "minecraft:mossy_cobblestone", meta: 0 };
        if (id === "minecraft:stonebrick" && meta === 0) return { id: "minecraft:stonebrick", meta: Math.random() < 0.5 ? 1 : 2 };
    }
    else
    {
        if (id === "minecraft:mossy_cobblestone") return { id: "minecraft:cobblestone", meta: 0 };
        if (id === "minecraft:cobblestone") return { id: "minecraft:stone", meta: 0 };
        if (id === "minecraft:stonebrick" && (meta === 1 || meta === 2)) return { id: "minecraft:stonebrick", meta: 0 };
    }

    return null;
}
```
