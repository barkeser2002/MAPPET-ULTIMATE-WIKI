# MercanRey6.js — possibleMoves() (satır 257)

[← MercanRey6.js](index.md) · [← Master](../../wiki.md)

```javascript
function possibleMoves(profile)
{
    var moves = [];

    if (hasTag(profile, "gm3")) moves.push("gm3/yok olma spam");
    if (hasTag(profile, "spine")) moves.push("spine baglama");
    if (hasTag(profile, "circle") || hasTag(profile, "red_circle")) moves.push("daire kilidi");
    if (hasTag(profile, "dimension")) moves.push("boyut/evren cekisi");
    if (hasTag(profile, "digital")) moves.push("data/glitch bozma");
    if (hasTag(profile, "mind")) moves.push("zihin/irade baskisi");
    if (hasTag(profile, "inventory_access")) moves.push("envanter/item erisimi");
    if (hasTag(profile, "telekinesis")) moves.push("telekinezi");
    if (hasTag(profile, "dismember")) moves.push("parcalama");
    if (hasTag(profile, "knockout")) moves.push("bayiltma");

    if (moves.length === 0)
    {
        moves.push(String(profile.decision || "bilgi az, tepki okuma"));
    }

    return moves.join(", ");
}
```
