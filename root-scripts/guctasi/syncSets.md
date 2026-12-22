# guctasi.js — syncSets() (satır 1522)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncSets(X)
{
    var s = X.set;
    var v = X.v["in"];

    if (v.n_pnF !== undefined) s.pnF = clamp(Math.round(Number(v.n_pnF)), 1, 5);
    if (v.n_bmS !== undefined) s.bmS = clamp(Math.round(Number(v.n_bmS)), 2, 10);
    if (v.n_slR !== undefined) s.slR = clamp(Math.round(Number(v.n_slR)), 4, 20);
    if (v.n_nvR !== undefined) s.nvR = clamp(Math.round(Number(v.n_nvR)), 8, 30);
    if (v.n_ovL !== undefined) s.ovL = clamp(Math.round(Number(v.n_ovL)), 1, 4);

    setsSet(X.st, X.uid, s);
}
```
