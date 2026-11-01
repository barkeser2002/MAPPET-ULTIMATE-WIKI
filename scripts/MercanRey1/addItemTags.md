# MercanRey1.js — addItemTags() (satır 420)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function addItemTags(text, tags)
{
    if (hasAny(text, ["spine", "spine gun"]))
    {
        pushUnique(tags, "spine");
    }

    if (hasAny(text, ["tft", "asa", "staff", "red staff", "kirmizi asa"]))
    {
        pushUnique(tags, "staff");
    }

    if (hasAny(text, ["caliburn"]))
    {
        pushUnique(tags, "caliburn");
    }

    if (hasAny(text, ["resetting", "reset sword"]))
    {
        pushUnique(tags, "resetting");
    }

    if (hasAny(text, ["altin", "gold", "gauntlet", "yumruk", "eldiven"]))
    {
        pushUnique(tags, "golden_gauntlet");
    }

    if (hasAny(text, ["revolver", "gun", "mermi"]))
    {
        pushUnique(tags, "projectile");
    }

    if (hasAny(text, ["circle", "daire", "halka"]))
    {
        pushUnique(tags, "circle");
    }
}
```
