# MercanRey2.js — addKeywordTags() (satır 506)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function addKeywordTags(text, tags)
{
    if (hasAny(text, ["spine"])) pushUnique(tags, "spine");
    if (hasAny(text, ["bayilt", "bayiltma", "morfin"])) pushUnique(tags, "knockout");
    if (hasAny(text, ["parcala", "parcalama", "uzuv", "kafa kop"])) pushUnique(tags, "dismember");
    if (hasAny(text, ["gm3", "yok olabilir", "yok olma"])) pushUnique(tags, "gm3");
    if (hasAny(text, ["hologram", "saydam", "hitbox"])) pushUnique(tags, "untouchable");
    if (hasAny(text, ["portal", "evren", "boyut", "dimension", "abyss", "silentum"])) pushUnique(tags, "dimension");
    if (hasAny(text, ["glitch", "data", "virus", "kod", "crash", "pc"])) pushUnique(tags, "digital");
    if (hasAny(text, ["akil", "zihin", "manipulasyon", "delirt", "kontrol", "itaat"])) pushUnique(tags, "mind");
    if (hasAny(text, ["envanter", "item cal", "esya cal"])) pushUnique(tags, "inventory_access");
    if (hasAny(text, ["daire", "circle", "halka"])) pushUnique(tags, "circle");
    if (hasAny(text, ["beam", "isin"])) pushUnique(tags, "beam");
    if (hasAny(text, ["telekinezi", "gravity", "havaya"])) pushUnique(tags, "telekinesis");
    if (hasAny(text, ["resetting"])) pushUnique(tags, "resetting");
    if (hasAny(text, ["caliburn"])) pushUnique(tags, "caliburn");
}
```
