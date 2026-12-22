# evren.js — resolveBattle() (satır 792)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](resolveBattle.md)

```javascript
    mapPut(c, map);
    b.st = "bitti";
    b.win = aWins ? "a" : "d";
    b.res = text;
    b.by = byName || "otomatik";
    saveBattle(c, b);
    hist(c, "sava\u015f", text);
    tellFaction(c, fa, SS + (aWins ? "a" : "c") + text);
    tellFaction(c, fd, SS + (aWins ? "c" : "a") + text);

    return res(true, text);
}
```
